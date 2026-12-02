import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Studio } from "@/components/studios/studio-types";
import { StudioCard } from "@/components/studios/studio-card";
import { connection } from "next/server";

export function FeaturedStudiosSkeleton() {
  return (
    <section className="py-16 sm:py-20 border-t border-border/70 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 animate-pulse">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <div className="h-6 w-36 rounded-full bg-muted" />
            <div className="h-9 w-72 rounded-xl bg-muted" />
            <div className="h-4 w-96 max-w-full rounded bg-muted" />
          </div>
          <div className="h-10 w-44 rounded-xl bg-muted" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="aspect-[16/10] w-full bg-muted" />
              <div className="p-5 space-y-3">
                <div className="h-5 w-3/4 rounded bg-muted" />
                <div className="h-4 w-1/2 rounded bg-muted" />
                <div className="h-4 w-2/3 rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function FeaturedStudios() {
await connection();

  let topStudios: Studio[] = [];

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
    const res = await fetch(`${apiUrl}/studios`, {
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      const allStudios: Studio[] = Array.isArray(data)
        ? data
        : Array.isArray(data?.studios)
          ? data.studios
          : Array.isArray(data?.data)
            ? data.data
            : [];

      topStudios = allStudios.slice(0, 3);
    }
  } catch (error) {
    console.error("Failed to fetch featured studios:", error);
  }

  if (topStudios.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-20 border-t border-border/70 bg-zinc-50/50 dark:bg-zinc-950/60 transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">

            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Top Creative Studios
            </h2>

            <p className="max-w-2xl text-sm sm:text-base text-muted-foreground">
              Handpicked photography lofts, sound stages, and production rooms
              ready to book by the hour.
            </p>
          </div>

          <Link
            href="/studios"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card hover:bg-accent dark:bg-zinc-900 dark:hover:bg-zinc-800 px-4 py-2.5 text-xs sm:text-sm font-semibold text-foreground shadow-2xs transition-all duration-200 hover:translate-x-0.5 shrink-0"
          >
            <span>Explore All Studios</span>
            <ArrowRight className="h-4 w-4 text-[#15803d] dark:text-emerald-400" />
          </Link>
        </div>

        {/* 3-Column Studio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topStudios.map((studio, index) => (
            <StudioCard
              key={studio._id || studio.id || `${studio.title}-${index}`}
              studio={studio}
            />
          ))}
        </div>
      </div>
    </section>
  );
}