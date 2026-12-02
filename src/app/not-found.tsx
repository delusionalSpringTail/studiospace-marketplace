import React from "react";
import Link from "next/link";
import { CameraOff, Compass, Home, Plus } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 dark:bg-zinc-950 text-foreground flex items-center justify-center px-4 sm:px-6 py-16 transition-colors">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-border/80 bg-card p-8 sm:p-12 text-center shadow-xs">
        {/* Subtle Decorative Corner Viewfinder Marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-5 left-5 h-5 w-5 border-t-2 border-l-2 border-emerald-600/35 dark:border-emerald-400/35 rounded-tl-md"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-5 right-5 h-5 w-5 border-t-2 border-r-2 border-emerald-600/35 dark:border-emerald-400/35 rounded-tr-md"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b-2 border-l-2 border-emerald-600/35 dark:border-emerald-400/35 rounded-bl-md"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b-2 border-r-2 border-emerald-600/35 dark:border-emerald-400/35 rounded-br-md"
        />

        {/* Icon Badge */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-600/20 bg-emerald-600/10 dark:border-emerald-400/20 dark:bg-emerald-500/15 text-[#15803d] dark:text-emerald-400">
          <CameraOff className="h-7 w-7" />
        </div>

        {/* Status Pill */}
        <div className="mt-5">
          <span className="inline-flex items-center rounded-full border border-emerald-600/20 bg-emerald-600/10 dark:border-emerald-400/20 dark:bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#15803d] dark:text-emerald-400">
            Error 404 • Out of Frame
          </span>
        </div>

        {/* Large 404 Display */}
        <h1 className="mt-4 text-5xl sm:text-7xl font-extrabold tracking-tight text-foreground">
          4<span className="text-[#15803d] dark:text-emerald-400">0</span>4
        </h1>

        <h2 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          We couldn&apos;t find that studio space
        </h2>

        <p className="mx-auto mt-2.5 max-w-md text-xs sm:text-sm text-muted-foreground leading-relaxed">
          The page or studio listing you&apos;re looking for may have been
          removed, renamed, or moved to a different location.
        </p>

        {/* Primary & Secondary Actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/studios"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5"
          >
            <Compass className="h-4 w-4" />
            <span>Explore Studios</span>
          </Link>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background hover:bg-accent px-5 py-3 text-sm font-semibold text-foreground transition-colors"
          >
            <Home className="h-4 w-4 text-muted-foreground" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Quick Helpful Footer Link */}
        <div className="mt-8 pt-6 border-t border-border/70">
          <Link
            href="/studios/new"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-[#15803d] dark:hover:text-emerald-400 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Want to host your own creative space? List a studio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}