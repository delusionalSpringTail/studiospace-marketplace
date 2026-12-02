"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  Users,
  DollarSign,
  MapPin,
  Zap,
  Loader2,
  Link2,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Studio,
  CATEGORY_OPTIONS,
  toCategorySlug,
} from "../studio-types";
import { AmenitiesSelector } from "../new/amenities-selector";

interface EditStudioModalProps {
  studio: Studio;
  isOpen: boolean;
  onClose: () => void;
}

export function EditStudioModal({
  studio,
  isOpen,
  onClose,
}: EditStudioModalProps) {
  const router = useRouter();
  const studioId = studio._id || studio.id || "";

  const [title, setTitle] = useState(studio.title || "");
  const [category, setCategory] = useState(
    toCategorySlug(studio.category || "photo-studio")
  );
  const [capacity, setCapacity] = useState(String(studio.capacity ?? 10));
  const [hourlyRate, setHourlyRate] = useState(String(studio.hourlyRate ?? 50));
  const [securityDeposit, setSecurityDeposit] = useState(
    String(studio.securityDeposit ?? 0)
  );
  const [area, setArea] = useState(studio.area || "");
  const [address, setAddress] = useState(studio.address || "");
  const [imagesText, setImagesText] = useState(
    Array.isArray(studio.images) ? studio.images.join(", ") : ""
  );
  const [amenities, setAmenities] = useState<string[]>(
    Array.isArray(studio.amenities) ? studio.amenities : []
  );
  const [overview, setOverview] = useState(studio.overview || "");
  const [instantBook, setInstantBook] = useState(Boolean(studio.instantBook));

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isUpdating, setIsUpdating] = useState(false);



  const handleToggleAmenity = (amenity: string) => {
    setAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((item) => item !== amenity)
        : [...prev, amenity]
    );
  };

  const handleAddCustomAmenity = (amenity: string) => {
    setAmenities((prev) => {
      if (
        prev.some((item) => item.toLowerCase() === amenity.toLowerCase())
      ) {
        toast("Amenity already added.");
        return prev;
      }
      return [...prev, amenity];
    });
  };

  const parseImageUrls = (): string[] => {
    return imagesText
      .split(",")
      .map((url) => url.trim())
      .filter(Boolean);
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (title.trim().length < 3) {
      nextErrors.title = "Studio title must be at least 3 characters.";
    }
    if (!capacity || Number(capacity) < 1) {
      nextErrors.capacity = "Enter a valid guest capacity (at least 1).";
    }
    if (!hourlyRate || Number(hourlyRate) < 1) {
      nextErrors.hourlyRate = "Enter a valid hourly rate.";
    }
    if (area.trim().length < 2) {
      nextErrors.area = "Area / neighborhood is required.";
    }
    if (address.trim().length < 5) {
      nextErrors.address = "Full street address is required.";
    }

    const parsedUrls = parseImageUrls();
    if (parsedUrls.length !== 3) {
      nextErrors.images = `Please provide exactly 3 comma-separated image URLs (${parsedUrls.length}/3 provided).`;
    } else {
      const hasInvalidUrl = parsedUrls.some((u) => {
        try {
          const url = new URL(u);
          return !["http:", "https:"].includes(url.protocol);
        } catch {
          return true;
        }
      });
      if (hasInvalidUrl) {
        nextErrors.images = "One or more image URLs are invalid.";
      }
    }

    if (overview.trim().length < 20) {
      nextErrors.overview =
        "Please provide at least 20 characters describing your studio specs.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleUpdate = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setIsUpdating(true);
    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

      const updatedPayload = {
        title: title.trim(),
        category: toCategorySlug(category),
        capacity: Number(capacity),
        hourlyRate: Number(hourlyRate),
        securityDeposit: Number(securityDeposit) || 0,
        area: area.trim(),
        address: address.trim(),
        images: parseImageUrls(),
        amenities,
        overview: overview.trim(),
        instantBook,
      };

      const res = await fetch(`${apiUrl}/studio/${studioId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedPayload),
      });

      if (!res.ok) {
        throw new Error("Failed to update studio listing.");
      }

      toast.success("Studio updated successfully!");
      onClose();
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not update studio."
      );
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open && !isUpdating) onClose();
      }}
    >
      <DialogContent className="sm:max-w-3xl max-h-[90vh] flex flex-col p-0 gap-0 overflow-hidden rounded-3xl border-border bg-card text-card-foreground">
        <DialogHeader className="border-b border-border/80 px-5 py-4 sm:px-7 sm:py-5 text-left shrink-0">
          <DialogTitle className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
            Edit Studio Listing
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-muted-foreground">
            Update your workspace details, pricing, and photo links.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleUpdate}
          noValidate
          className="flex flex-col flex-1 min-h-0"
        >
          {/* Scrollable Form Fields */}
          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-5">
            {/* Studio Title */}
            <div className="space-y-1.5">
              <label
                htmlFor="edit-title"
                className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
              >
                Studio Title *
              </label>
              <input
                id="edit-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors ${
                  errors.title
                    ? "border-red-500 ring-1 ring-red-500"
                    : "border-border focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
                }`}
              />
              {errors.title && (
                <p className="text-xs text-red-500 dark:text-red-400">
                  {errors.title}
                </p>
              )}
            </div>

            {/* Category & Max Capacity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="edit-category"
                  className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
                >
                  Category *
                </label>
                <select
                  id="edit-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm font-medium text-foreground outline-none focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
                >
                  {CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="edit-capacity"
                  className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
                >
                  Max Capacity (Guests) *
                </label>
                <div className="relative">
                  <Users className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    id="edit-capacity"
                    type="number"
                    min={1}
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    className={`w-full rounded-xl border bg-background pl-10 pr-4 py-2.5 text-sm text-foreground outline-none transition-colors ${
                      errors.capacity
                        ? "border-red-500 ring-1 ring-red-500"
                        : "border-border focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
                    }`}
                  />
                </div>
                {errors.capacity && (
                  <p className="text-xs text-red-500 dark:text-red-400">
                    {errors.capacity}
                  </p>
                )}
              </div>
            </div>

            {/* Hourly Rate & Security Deposit */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="edit-rate"
                  className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
                >
                  Hourly Rate ($) *
                </label>
                <div className="relative">
                  <DollarSign className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    id="edit-rate"
                    type="number"
                    min={1}
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(e.target.value)}
                    className={`w-full rounded-xl border bg-background pl-9 pr-4 py-2.5 text-sm text-foreground outline-none transition-colors ${
                      errors.hourlyRate
                        ? "border-red-500 ring-1 ring-red-500"
                        : "border-border focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
                    }`}
                  />
                </div>
                {errors.hourlyRate && (
                  <p className="text-xs text-red-500 dark:text-red-400">
                    {errors.hourlyRate}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="edit-deposit"
                  className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
                >
                  Security Deposit ($)
                </label>
                <div className="relative">
                  <DollarSign className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    id="edit-deposit"
                    type="number"
                    min={0}
                    value={securityDeposit}
                    onChange={(e) => setSecurityDeposit(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background pl-9 pr-4 py-2.5 text-sm text-foreground outline-none focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* Area & Street Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="edit-area"
                  className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
                >
                  Area / Neighborhood *
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    id="edit-area"
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className={`w-full rounded-xl border bg-background pl-10 pr-4 py-2.5 text-sm text-foreground outline-none transition-colors ${
                      errors.area
                        ? "border-red-500 ring-1 ring-red-500"
                        : "border-border focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
                    }`}
                  />
                </div>
                {errors.area && (
                  <p className="text-xs text-red-500 dark:text-red-400">
                    {errors.area}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="edit-address"
                  className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
                >
                  Full Street Address *
                </label>
                <input
                  id="edit-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className={`w-full rounded-xl border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors ${
                    errors.address
                      ? "border-red-500 ring-1 ring-red-500"
                      : "border-border focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
                  }`}
                />
                {errors.address && (
                  <p className="text-xs text-red-500 dark:text-red-400">
                    {errors.address}
                  </p>
                )}
              </div>
            </div>

            {/* Comma-Separated Image URLs Text Box */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="edit-images"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-muted-foreground"
                >
                  <Link2 className="h-3.5 w-3.5" />
                  <span>Image URLs (Comma-Separated, 3 Required) *</span>
                </label>
                <span className="text-xs text-muted-foreground">
                  {parseImageUrls().length} / 3 URLs
                </span>
              </div>
              <textarea
                id="edit-images"
                rows={3}
                value={imagesText}
                onChange={(e) => setImagesText(e.target.value)}
                placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg, https://example.com/img3.jpg"
                className={`w-full rounded-xl border bg-background p-3.5 text-xs sm:text-sm font-mono text-foreground placeholder:text-muted-foreground outline-none transition-colors resize-y ${
                  errors.images
                    ? "border-red-500 ring-1 ring-red-500"
                    : "border-border focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
                }`}
              />
              {errors.images && (
                <p className="text-xs text-red-500 dark:text-red-400">
                  {errors.images}
                </p>
              )}
            </div>

            {/* Amenities */}
            <AmenitiesSelector
              selected={amenities}
              onToggle={handleToggleAmenity}
              onAddCustom={handleAddCustomAmenity}
            />

            {/* Studio Overview */}
            <div className="space-y-1.5">
              <label
                htmlFor="edit-overview"
                className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
              >
                Studio Overview &amp; Specs *
              </label>
              <textarea
                id="edit-overview"
                rows={5}
                value={overview}
                onChange={(e) => setOverview(e.target.value)}
                className={`w-full rounded-xl border bg-background p-3.5 text-sm text-foreground outline-none transition-colors resize-y ${
                  errors.overview
                    ? "border-red-500 ring-1 ring-red-500"
                    : "border-border focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
                }`}
              />
              {errors.overview && (
                <p className="text-xs text-red-500 dark:text-red-400">
                  {errors.overview}
                </p>
              )}
            </div>

            {/* Instant Book Toggle */}
            <label className="cursor-pointer flex items-center justify-between rounded-2xl border border-border bg-background/60 p-3.5 hover:bg-accent/40 transition-colors">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                  <Zap className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Enable Instant Book
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Allow creators to book available slots immediately.
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={instantBook}
                onChange={(e) => setInstantBook(e.target.checked)}
                className="h-4 w-4 accent-[#15803d] rounded cursor-pointer"
              />
            </label>
          </div>

          {/* Bottom Footer: Cancel & Update */}
          <DialogFooter className="border-t border-border/80 bg-muted/30 px-5 py-4 mb-1 sm:px-7 shrink-0 gap-2.5 sm:justify-end">
            <button
              type="button"
              disabled={isUpdating}
              onClick={onClose}
              className="cursor-pointer w-full sm:w-auto rounded-xl border border-border bg-background hover:bg-accent px-5 py-2.5 text-sm font-semibold text-foreground transition-colors disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isUpdating}
              className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors disabled:opacity-60"
            >
              {isUpdating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Updating...</span>
                </>
              ) : (
                <span>Update</span>
              )}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}