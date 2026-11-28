"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  Zap,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ImageIcon,
} from "lucide-react";
import { Studio, formatCategoryLabel } from "./studio-types";

interface StudioCardProps {
  studio: Studio;
}

export function StudioCard({ studio }: StudioCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const images = Array.isArray(studio.images) ? studio.images : [];
  const safeIndex =
    images.length === 0 ? 0 : Math.min(activeIndex, images.length - 1);
  const currentImage = images[safeIndex];
  const studioId = studio._id || studio.id || "";

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (images.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (images.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card text-card-foreground shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-600/40 dark:hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-950/5 dark:hover:shadow-black/40">
      <div>
        {/* Edge-to-Edge Image Carousel Stage */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/70 dark:bg-zinc-900">
          {currentImage ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentImage}
                alt={studio.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/60 to-transparent" />
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-muted-foreground">
              <ImageIcon className="h-6 w-6 opacity-50" />
              <span className="text-xs">No image available</span>
            </div>
          )}

          {/* Top-Left Category Pill */}
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center rounded-full bg-background/90 dark:bg-zinc-950/85 px-3 py-1 text-xs font-semibold text-foreground shadow-xs backdrop-blur-md border border-border/60">
              {formatCategoryLabel(studio.category)}
            </span>
          </div>

          {/* Left / Right Image Switcher Arrows */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous studio photo"
                className="cursor-pointer absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md border border-white/20 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all hover:bg-white hover:text-zinc-900"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next studio photo"
                className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md border border-white/20 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all hover:bg-white hover:text-zinc-900"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              {/* Bottom Dots */}
              <div className="absolute bottom-2.5 inset-x-0 z-10 flex items-center justify-center gap-1.5">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }}
                    aria-label={`Photo ${idx + 1}`}
                    className={`cursor-pointer h-1.5 rounded-full transition-all ${
                      idx === safeIndex
                        ? "w-4 bg-white"
                        : "w-1.5 bg-white/55 hover:bg-white/85"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Padded Content Area */}
        <div className="p-5 pb-4 space-y-2">
          <h3 className="text-lg font-bold tracking-tight text-foreground line-clamp-1 group-hover:text-[#15803d] dark:group-hover:text-emerald-400 transition-colors">
            {studio.title}
          </h3>

          {/* Capacity & Instant Book */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 shrink-0" />
              <span>Up to {studio.capacity} guests</span>
            </span>

            {studio.instantBook && (
              <>
                <span>•</span>
                <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                  <Zap className="h-3.5 w-3.5 fill-current shrink-0" />
                  <span>Instant book</span>
                </span>
              </>
            )}
          </div>

          {/* Neighborhood / Area */}
          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#15803d] dark:text-emerald-400" />
            <span className="truncate">{studio.area}</span>
          </p>
        </div>
      </div>

      {/* Card Footer: Price + Book Now Button */}
      <div className="px-5 pb-5 pt-3.5 border-t border-border/70 flex items-center justify-between gap-3">
        <div>
          <span className="text-lg font-bold text-foreground">
            ${studio.hourlyRate}
          </span>
          <span className="text-xs sm:text-sm text-muted-foreground"> / hr</span>
        </div>

        <Link
          href={`/studios/${studioId}`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-2xs transition-all duration-200 hover:translate-x-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
        >
          <span>Book Now</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}