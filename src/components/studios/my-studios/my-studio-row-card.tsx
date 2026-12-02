"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Users,
  Zap,
  ArrowRight,
  ImageIcon,
  CalendarDays,
} from "lucide-react";
import { Studio, formatCategoryLabel } from "../studio-types";

interface MyStudioRowCardProps {
  studio: Studio;
}

export function MyStudioRowCard({ studio }: MyStudioRowCardProps) {
  const studioId = studio._id || studio.id || "";
  const coverImage = Array.isArray(studio.images) ? studio.images[0] : "";
  const listedDate = studio.createdAt
    ? new Date(studio.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <article className="group flex w-full flex-col sm:flex-row sm:h-40 md:h-44 overflow-hidden rounded-2xl border border-border/80 bg-card text-card-foreground shadow-xs transition-all duration-200 hover:border-emerald-600/40 dark:hover:border-emerald-500/40 hover:shadow-md">
      {/* Corner-to-Corner Fixed-Dimension Left Thumbnail */}
      <div className="relative h-48 sm:h-full w-full sm:w-56 md:w-64 shrink-0 overflow-hidden bg-muted">
        {coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={coverImage}
            alt={studio.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <ImageIcon className="h-6 w-6 opacity-50" />
          </div>
        )}

        {/* Category Pill */}
        <span className="absolute top-3 left-3 z-10 rounded-full bg-background/90 dark:bg-zinc-950/85 px-2.5 py-0.5 text-[11px] font-semibold text-foreground backdrop-blur-md border border-border/60">
          {formatCategoryLabel(studio.category)}
        </span>
      </div>

      {/* Right Content + Details Action */}
      <div className="flex flex-1 flex-col md:flex-row md:items-center justify-between gap-4 p-4 sm:px-6 sm:py-5 min-w-0">
        {/* Metadata Column */}
        <div className="flex flex-col justify-center min-w-0 flex-1 space-y-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href={`/studios/${studioId}`}
              className="truncate text-base sm:text-lg font-bold tracking-tight text-foreground hover:text-[#15803d] dark:hover:text-emerald-400 transition-colors"
            >
              {studio.title}
            </Link>

            {studio.instantBook && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                <Zap className="h-3 w-3 fill-current" />
                <span>Instant Book</span>
              </span>
            )}
          </div>

          {/* Single-Line Location */}
          <p className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground min-w-0">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#15803d] dark:text-emerald-400" />
            <span className="truncate">
              {studio.area}
              {studio.address ? ` • ${studio.address}` : ""}
            </span>
          </p>

          {/* Capacity, Rate & Listed Date */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs sm:text-sm">
            <span className="font-bold text-foreground">
              ${studio.hourlyRate}
              <span className="font-normal text-muted-foreground"> / hr</span>
            </span>

            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Users className="h-3.5 w-3.5 shrink-0" />
              <span>Up to {studio.capacity} guests</span>
            </span>

            {listedDate && (
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                <span>{listedDate}</span>
              </span>
            )}
          </div>
        </div>

        {/* Fixed-Alignment Details Action Button */}
        <div className="flex items-center justify-end pt-3 md:pt-0 border-t md:border-t-0 border-border/70 shrink-0">
          <Link
            href={`/studios/${studioId}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-2xs transition-all duration-200 hover:translate-x-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          >
            <span>Details</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}