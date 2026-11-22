"use client";

import React, { useState, useRef } from "react";
import toast from "react-hot-toast";
import { Upload, Link2, Plus, X, ImageIcon } from "lucide-react";
import { StudioImageItem } from "./type";

interface ImageUploaderProps {
  images: StudioImageItem[];
  onAddImages: (newItems: StudioImageItem[]) => void;
  onRemoveImage: (id: string) => void;
  error?: string;
}

const REQUIRED_IMAGE_COUNT = 3;

export function ImageUploader({
  images,
  onAddImages,
  onRemoveImage,
  error,
}: ImageUploaderProps) {
  const [mode, setMode] = useState<"upload" | "link">("upload");
  const [urlInput, setUrlInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const remainingSlots = REQUIRED_IMAGE_COUNT - images.length;
  const isFull = remainingSlots <= 0;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    e.target.value = ""; // Reset input so same file can be re-selected if removed

    if (selectedFiles.length === 0) return;

    if (isFull) {
      toast.error(`You can only add ${REQUIRED_IMAGE_COUNT} images.`);
      return;
    }

    const validFiles = selectedFiles.filter((file) => {
      if (!file.type.startsWith("image/")) {
        toast.error(`"${file.name}" is not a valid image file.`);
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`"${file.name}" exceeds the 5MB limit.`);
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    const filesToTake = validFiles.slice(0, remainingSlots);
    if (validFiles.length > remainingSlots) {
      toast(
        `Only ${remainingSlots} slot${remainingSlots === 1 ? "" : "s"} left — added first ${filesToTake.length}.`
      );
    }

    const newItems: StudioImageItem[] = filesToTake.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      previewUrl: URL.createObjectURL(file),
      file,
      source: "upload",
    }));

    onAddImages(newItems);
  };

  const handleAddLink = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;

    if (isFull) {
      toast.error(`You can only add ${REQUIRED_IMAGE_COUNT} images.`);
      return;
    }

    try {
      const parsed = new URL(trimmed);
      if (!["http:", "https:"].includes(parsed.protocol)) {
        toast.error("Please enter a valid http or https image URL.");
        return;
      }
    } catch {
      toast.error("Please enter a valid image URL.");
      return;
    }

    onAddImages([
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        previewUrl: trimmed,
        source: "link",
      },
    ]);
    setUrlInput("");
  };

  return (
    <div className="space-y-3">
      {/* Label & Counter Pill */}
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
          Studio Images (3 Required) *
        </label>
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            images.length === REQUIRED_IMAGE_COUNT
              ? "bg-emerald-600/15 text-[#15803d] dark:bg-emerald-500/20 dark:text-emerald-400"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {images.length} / {REQUIRED_IMAGE_COUNT} added
        </span>
      </div>

      {/* Mode Switcher Tabs: Upload vs Image Link */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMode("upload")}
          className={`cursor-pointer inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors ${
            mode === "upload"
              ? "bg-foreground text-background border-foreground"
              : "bg-background text-muted-foreground border-border hover:text-foreground hover:bg-accent/60"
          }`}
        >
          <Upload className="h-4 w-4" />
          <span>Upload</span>
        </button>

        <button
          type="button"
          onClick={() => setMode("link")}
          className={`cursor-pointer inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors ${
            mode === "link"
              ? "bg-foreground text-background border-foreground"
              : "bg-background text-muted-foreground border-border hover:text-foreground hover:bg-accent/60"
          }`}
        >
          <Link2 className="h-4 w-4" />
          <span>Image link</span>
        </button>
      </div>

      {/* Input Area */}
      {mode === "upload" ? (
        <div key="upload-mode">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            disabled={isFull}
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={isFull}
            onClick={() => fileInputRef.current?.click()}
            className={`w-full rounded-2xl border border-dashed p-6 sm:p-7 flex flex-col items-center justify-center gap-2 text-center transition-colors ${
              isFull
                ? "border-border/60 bg-muted/30 text-muted-foreground/60 cursor-not-allowed"
                : "cursor-pointer border-border bg-background/60 hover:bg-accent/40 hover:border-emerald-600/50 dark:hover:border-emerald-500/50 text-muted-foreground"
            }`}
          >
            <Upload className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">
              {isFull
                ? "Maximum 3 images reached"
                : `Click to choose image${remainingSlots > 1 ? "s" : ""} (${remainingSlots} remaining)`}
            </span>
            <span className="text-xs text-muted-foreground">
              PNG, JPG, or WEBP up to 5MB each (uploaded via ImgBB)
            </span>
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <input
            type="url"
            value={urlInput}
            disabled={isFull}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddLink();
              }
            }}
            placeholder={
              isFull
                ? "Maximum 3 images reached"
                : "https://example.com/studio-photo.jpg"
            }
            className="flex-1 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500 disabled:opacity-50"
          />
          <button
            type="button"
            disabled={isFull || !urlInput.trim()}
            onClick={handleAddLink}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-border bg-card hover:bg-accent px-4 py-2.5 text-sm font-medium text-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="h-4 w-4" />
            <span>Add</span>
          </button>
        </div>
      )}

      {/* 3-Slot Thumbnail Preview Strip Below Image Field */}
      <div className="grid grid-cols-3 gap-3 pt-1">
        {Array.from({ length: REQUIRED_IMAGE_COUNT }).map((_, slotIndex) => {
          const item = images[slotIndex];
          if (!item) {
            return (
              <div
                key={`empty-slot-${slotIndex}`}
                className="aspect-4/3 rounded-xl border border-dashed border-border/80 bg-muted/30 flex flex-col items-center justify-center gap-1 text-muted-foreground/60"
              >
                <ImageIcon className="h-4 w-4" />
                <span className="text-[11px] font-medium">
                  Photo {slotIndex + 1}
                </span>
              </div>
            );
          }

          return (
            <div
              key={item.id}
              className="group relative aspect-4/3 overflow-hidden rounded-xl border border-border bg-muted"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.previewUrl}
                alt={`Studio preview ${slotIndex + 1}`}
                className="h-full w-full object-cover"
              />

              {/* Source Badge */}
              <span className="absolute bottom-1.5 left-1.5 rounded-md bg-black/65 px-1.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
                {item.source === "upload" ? "ImgBB" : "Link"}
              </span>

              {/* Discard Cross Button */}
              <button
                type="button"
                onClick={() => onRemoveImage(item.id)}
                aria-label={`Remove image ${slotIndex + 1}`}
                className="cursor-pointer absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/75 text-white hover:bg-red-600 transition-colors shadow-xs"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      {error && (
        <p className="text-xs text-red-500 dark:text-red-400">{error}</p>
      )}
    </div>
  );
}