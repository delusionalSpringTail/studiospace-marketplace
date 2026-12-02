"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";

interface StudioGalleryProps {
  images: string[];
  title: string;
}

export function StudioGallery({ images, title }: StudioGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const validImages = Array.isArray(images) ? images.filter(Boolean) : [];
  const safeIndex =
    validImages.length === 0
      ? 0
      : Math.min(activeIndex, validImages.length - 1);

  const handlePrev = () => {
    if (validImages.length <= 1) return;
    setActiveIndex(
      (prev) => (prev - 1 + validImages.length) % validImages.length
    );
  };

  const handleNext = () => {
    if (validImages.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % validImages.length);
  };

  if (validImages.length === 0) {
    return (
      <div className="flex aspect-[16/9] max-h-[440px] w-full flex-col items-center justify-center gap-2 rounded-3xl border border-border bg-muted/60 text-muted-foreground">
        <ImageIcon className="h-8 w-8 opacity-50" />
        <span className="text-sm font-medium">No studio images available</span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-3.5 lg:h-[460px] xl:h-[520px] overflow-hidden rounded-2xl sm:rounded-3xl">
      {/* Left: Primary Active Image (8 Columns) */}
      <div className="lg:col-span-8 relative aspect-[16/10] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-2xl border border-border/80 bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={validImages[safeIndex]}
          alt={`${title} - Photo ${safeIndex + 1}`}
          className="absolute inset-0 h-full w-full object-cover transition-all duration-300"
        />

        {/* Photo Counter Pill */}
        <div className="absolute bottom-3.5 left-3.5 z-10 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          {safeIndex + 1} / {validImages.length}
        </div>

        {/* Left / Right Controls */}
        {validImages.length > 1 && (
          <div className="absolute bottom-3.5 right-3.5 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-zinc-900"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-zinc-900"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Right: 3 Stacked Thumbnails (4 Columns, Strictly Clipped to 1/3 Height Each) */}
      <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 lg:grid-rows-3 lg:h-full gap-2.5 sm:gap-3">
        {validImages.map((imgUrl, idx) => {
          const isSelected = idx === safeIndex;
          return (
            <button
              key={`${imgUrl}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select photo ${idx + 1}`}
              className={`cursor-pointer relative aspect-[16/10] lg:aspect-auto lg:min-h-0 h-full w-full overflow-hidden rounded-xl sm:rounded-2xl border-2 transition-all ${
                isSelected
                  ? "border-[#15803d] dark:border-emerald-400 ring-2 ring-emerald-500/25"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgUrl}
                alt={`${title} thumbnail ${idx + 1}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}