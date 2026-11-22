"use client";

import React, { useState } from "react";
import {
  Users,
  Zap,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  ShieldCheck,
} from "lucide-react";
import { StudioFormState, StudioImageItem } from "./type";

interface StudioLivePreviewProps {
  form: StudioFormState;
  images: StudioImageItem[];
}

export function StudioLivePreview({ form, images }: StudioLivePreviewProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Clamp index safely if user removes an image
  const safeIndex =
    images.length === 0 ? 0 : Math.min(activeIndex, images.length - 1);
  const currentImage = images[safeIndex];

  const handlePrev = () => {
    if (images.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    if (images.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const displayTitle = form.title.trim() || "Untitled Creative Studio";
  const displayArea = form.area.trim() || "Neighborhood, City";
  const displayCapacity = Number(form.capacity) > 0 ? Number(form.capacity) : 10;
  const displayRate = Number(form.hourlyRate) > 0 ? Number(form.hourlyRate) : 75;
  const displayDeposit =
    Number(form.securityDeposit) > 0 ? Number(form.securityDeposit) : 0;

  return (
    <div className="lg:sticky lg:top-24 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-muted-foreground">
          Live preview
        </span>
        <span className="text-xs text-muted-foreground">
          Updates in real time
        </span>
      </div>

      {/* Preview Card */}
      <div className="rounded-3xl border border-border/80 bg-card text-card-foreground p-4 shadow-sm transition-colors">
        {/* Image Stage with Left / Right Arrows */}
        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-muted/70 dark:bg-zinc-900 border border-border/60">
          {currentImage ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentImage.previewUrl}
                alt={displayTitle}
                className="h-full w-full object-cover transition-all duration-300"
              />

              {/* Subtle bottom gradient for dot visibility */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
              <ImageIcon className="h-7 w-7 opacity-50" />
              <span className="text-sm font-medium">No image yet</span>
              <span className="text-xs opacity-75">
                Add 3 photos to preview carousel
              </span>
            </div>
          )}

          {/* Top-Left Category Badge */}
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center rounded-full bg-background/90 dark:bg-zinc-950/85 px-3 py-1 text-xs font-semibold text-foreground shadow-xs backdrop-blur-md border border-border/60">
              {form.category}
            </span>
          </div>

          {/* Left & Right Carousel Buttons */}
          {images.length > 0 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                disabled={images.length <= 1}
                aria-label="Previous preview image"
                className="cursor-pointer absolute left-2.5 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md border border-white/20 transition-all hover:bg-white hover:text-zinc-900 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={images.length <= 1}
                aria-label="Next preview image"
                className="cursor-pointer absolute right-2.5 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md border border-white/20 transition-all hover:bg-white hover:text-zinc-900 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              {/* Bottom Slide Indicator Dots */}
              <div className="absolute bottom-2.5 inset-x-0 z-10 flex items-center justify-center gap-1.5">
                {images.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`cursor-pointer h-1.5 rounded-full transition-all ${
                      idx === safeIndex
                        ? "w-5 bg-white"
                        : "w-1.5 bg-white/55 hover:bg-white/85"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Card Metadata */}
        <div className="mt-4 space-y-2.5 px-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-bold tracking-tight text-foreground line-clamp-1">
              {displayTitle}
            </h3>
            <span className="shrink-0 rounded-md bg-emerald-600/10 dark:bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-[#15803d] dark:text-emerald-400">
              New
            </span>
          </div>

          {/* Capacity & Instant Book Row */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              <span>Up to {displayCapacity} guests</span>
            </span>

            {form.instantBook && (
              <>
                <span>•</span>
                <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                  <Zap className="h-3.5 w-3.5 fill-current" />
                  <span>Instant book</span>
                </span>
              </>
            )}
          </div>

          {/* Location */}
          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{displayArea}</span>
          </p>

          {/* Selected Amenities Preview */}
          {form.amenities.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {form.amenities.slice(0, 3).map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-border bg-muted/50 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                >
                  {item}
                </span>
              ))}
              {form.amenities.length > 3 && (
                <span className="rounded-lg border border-border bg-muted/50 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  +{form.amenities.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Price & Security Deposit Footer */}
          <div className="pt-3 mt-2 border-t border-border/70 flex items-center justify-between">
            <div>
              <span className="text-lg font-bold text-foreground">
                ${displayRate}
              </span>
              <span className="text-xs sm:text-sm text-muted-foreground">
                {" "}
                / hr
              </span>
            </div>

            {displayDeposit > 0 && (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-[#15803d] dark:text-emerald-400" />
                <span>${displayDeposit} deposit</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}