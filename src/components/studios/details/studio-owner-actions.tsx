"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Pencil, Trash2, Loader2 } from "lucide-react";
import { getJwtToken, useSession } from "@/lib/auth-client";
import { Studio } from "../studio-types";
import { EditStudioModal } from "./edit-studio-modal";

interface StudioOwnerActionsProps {
  studio: Studio;
}

export function StudioOwnerActions({ studio }: StudioOwnerActionsProps) {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const studioId = studio._id || studio.id || "";

  // Strict owner check: only render if logged-in user's email matches studio hostEmail
  const currentUserEmail = session?.user?.email?.trim().toLowerCase();
  const ownerEmail = studio.hostEmail?.trim().toLowerCase();
  const isOwner = Boolean(
    !isPending &&
      currentUserEmail &&
      ownerEmail &&
      currentUserEmail === ownerEmail
  );

  if (!isOwner || !studioId) {
    return null;
  }

  const handleDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);

    try {
      const token = await getJwtToken();
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const res = await fetch(`${apiUrl}/studio/${studioId}`, {
        method: "DELETE",
        headers: {
          authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to delete studio listing.");
      }

      toast.success("Studio deleted successfully.");
      router.push("/dashboard/listings");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not delete studio."
      );
      setIsDeleting(false);
      setConfirmingDelete(false);
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        {confirmingDelete ? (
          <div className="flex items-center gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2">
            <span className="text-xs sm:text-sm font-medium text-red-600 dark:text-red-400">
              Delete studio?
            </span>
            <button
              type="button"
              disabled={isDeleting}
              onClick={handleDelete}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg bg-red-600 hover:bg-red-700 px-3 py-1 text-xs sm:text-sm font-semibold text-white transition-colors disabled:opacity-60"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Deleting...</span>
                </>
              ) : (
                <span>Confirm</span>
              )}
            </button>
            <button
              type="button"
              disabled={isDeleting}
              onClick={() => setConfirmingDelete(false)}
              className="cursor-pointer rounded-lg px-2.5 py-1 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Cancel
            </button>
          </div>
        ) : (
          <>
            {/* Edit Button (Opens Popup Modal) */}
            <button
              type="button"
              onClick={() => setIsEditOpen(true)}
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-border bg-card hover:bg-accent dark:bg-zinc-900 dark:hover:bg-zinc-800 px-4 py-2.5 text-xs sm:text-sm font-semibold text-foreground shadow-2xs transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            >
              <Pencil className="h-4 w-4 text-[#15803d] dark:text-emerald-400" />
              <span>Edit</span>
            </button>

            {/* Delete Button */}
            <button
              type="button"
              onClick={() => setConfirmingDelete(true)}
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-red-600 dark:text-red-400 hover:text-white dark:hover:text-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-red-500/40"
            >
              <Trash2 className="h-4 w-4" />
              <span>Delete</span>
            </button>
          </>
        )}
      </div>

      {/* Pre-filled Edit Popup Form */}
      {isEditOpen && (
        <EditStudioModal
          studio={studio}
          isOpen={isEditOpen}
          onClose={() => setIsEditOpen(false)}
        />
      )}
    </>
  );
}