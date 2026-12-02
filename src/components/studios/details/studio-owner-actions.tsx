"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Pencil, Trash2, Loader } from "lucide-react";
import { useSession } from "@/lib/auth-client";

interface StudioOwnerActionsProps {
  studioId: string;
  hostEmail?: string;
}

export function StudioOwnerActions({
  studioId,
  hostEmail,
}: StudioOwnerActionsProps) {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Strict owner check: only render if logged-in user's email matches studio hostEmail
  const currentUserEmail = session?.user?.email?.trim().toLowerCase();
  const ownerEmail = hostEmail?.trim().toLowerCase();
  const isOwner = Boolean(
    !isPending &&
    currentUserEmail &&
    ownerEmail &&
    currentUserEmail === ownerEmail,
  );

  if (!isOwner || !studioId) {
    return null;
  }

  const handleDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const res = await fetch(`${apiUrl}/studio/${studioId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete studio listing.");
      }

      toast.success("Studio deleted successfully.");
      router.push("/dashboard/listings");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not delete studio.",
      );
      setIsDeleting(false);
      setConfirmingDelete(false);
    }
  };

  return (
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
              
                <Loader className="h-3.5 w-3.5 animate-spin" />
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
          {/* Edit Button */}
          <Link
            href={`/studios/${studioId}/edit`}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card hover:bg-accent dark:bg-zinc-900 dark:hover:bg-zinc-800 px-4 py-2.5 text-xs sm:text-sm font-semibold text-foreground shadow-2xs transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
          >
            <Pencil className="h-4 w-4 text-[#15803d] dark:text-emerald-400" />
            <span>Edit</span>
          </Link>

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
  );
}
