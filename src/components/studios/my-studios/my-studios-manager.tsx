"use client";

import React from "react";
import Link from "next/link";
import { Plus, Building2 } from "lucide-react";
import { Studio } from "../studio-types";
import { MyStudioRowCard } from "./my-studio-row-card";

interface MyStudiosManagerProps {
  initialStudios?: Studio[];
  userEmail: string;
}

export function MyStudiosManager({
  initialStudios = [],
  userEmail,
}: MyStudiosManagerProps) {
  const studios = Array.isArray(initialStudios) ? initialStudios : [];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 dark:bg-zinc-950 text-foreground py-8 sm:py-12 transition-colors">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Top Page Header (Without Host Workspace Tag) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              My Studio Listings
            </h1>

            <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
              Spaces published under{" "}
              <span className="font-medium text-foreground">{userEmail}</span> •{" "}
              <span>
                {studios.length} {studios.length === 1 ? "studio" : "studios"}
              </span>
            </p>
          </div>

          <Link
            href="/studios/new"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Studio</span>
          </Link>
        </div>

        {/* Horizontal Studio List or Empty State */}
        {studios.length > 0 ? (
          <div className="flex flex-col gap-4">
            {studios.map((studio, index) => (
              <MyStudioRowCard
                key={studio._id || studio.id || `${studio.title}-${index}`}
                studio={studio}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-border bg-card/60 py-16 px-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/10 text-[#15803d] dark:text-emerald-400 mb-3">
              <Building2 className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-foreground">
              You haven&apos;t listed any studios yet
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-xs sm:text-sm text-muted-foreground">
              Share your photography, podcast, or production space with
              creators and start receiving hourly bookings.
            </p>
            <Link
              href="/studios/new"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Create Your First Listing</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}