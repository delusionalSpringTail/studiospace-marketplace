"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  Users,
  DollarSign,
  MapPin,
  Loader2,
  Zap,
  Mail,
  MoveUpRight,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { uploadImageToImgBB } from "@/lib/imgbb";
import {
  STUDIO_CATEGORIES,
  StudioFormState,
  StudioImageItem,
  NewStudioPayload,
} from "./type";
import { ImageUploader } from "./image-uploader";
import { AmenitiesSelector } from "./amenities-selector";
import { StudioLivePreview } from "./studio-live-preview";
import Link from "next/link";

const INITIAL_FORM_STATE: StudioFormState = {
  title: "",
  category: STUDIO_CATEGORIES[0],
  capacity: "15",
  hourlyRate: "75",
  securityDeposit: "100",
  area: "",
  address: "",
  instantBook: true,
  amenities: ["High-Speed WiFi"],
  overview: "",
};

export function AddStudioForm() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [form, setForm] = useState<StudioFormState>(INITIAL_FORM_STATE);
  const [images, setImages] = useState<StudioImageItem[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = <K extends keyof StudioFormState>(
    key: K,
    value: StudioFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleAddImages = (newItems: StudioImageItem[]) => {
    setImages((prev) => [...prev, ...newItems].slice(0, 3));
    if (errors.images) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.images;
        return next;
      });
    }
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => {
      const target = prev.find((img) => img.id === id);
      if (
        target?.source === "upload" &&
        target.previewUrl.startsWith("blob:")
      ) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((img) => img.id !== id);
    });
  };

  const handleToggleAmenity = (amenity: string) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((item) => item !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleAddCustomAmenity = (amenity: string) => {
    setForm((prev) => {
      if (
        prev.amenities.some(
          (item) => item.toLowerCase() === amenity.toLowerCase(),
        )
      ) {
        toast("Amenity already added.");
        return prev;
      }
      return {
        ...prev,
        amenities: [...prev.amenities, amenity],
      };
    });
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (form.title.trim().length < 3) {
      nextErrors.title = "Studio title must be at least 3 characters.";
    }
    if (!form.capacity || Number(form.capacity) < 1) {
      nextErrors.capacity = "Enter a valid guest capacity (at least 1).";
    }
    if (!form.hourlyRate || Number(form.hourlyRate) < 1) {
      nextErrors.hourlyRate = "Enter a valid hourly rate.";
    }
    if (form.area.trim().length < 2) {
      nextErrors.area = "Area / neighborhood is required.";
    }
    if (form.address.trim().length < 5) {
      nextErrors.address = "Full street address is required.";
    }
    if (images.length !== 3) {
      nextErrors.images = `Please add exactly 3 images (${images.length}/3 added).`;
    }
    if (form.overview.trim().length < 20) {
      nextErrors.overview =
        "Please provide at least 20 characters describing your studio specs.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!session?.user?.email) {
      toast.error("You must be logged in to publish a studio.");
      router.push("/login?callbackUrl=/studios/new");
      return;
    }

    if (!validate()) {
      toast.error("Please fix the highlighted fields before submitting.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Resolve all 3 images: upload local files to ImgBB, keep direct links as-is
      const resolvedUrls = await Promise.all(
        images.map(async (item) => {
          if (item.source === "upload" && item.file) {
            return await uploadImageToImgBB(item.file);
          }
          return item.previewUrl;
        }),
      );

      const payload: NewStudioPayload = {
        title: form.title.trim(),
        category: form.category
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, ""),
        capacity: Number(form.capacity),
        hourlyRate: Number(form.hourlyRate),
        securityDeposit: Number(form.securityDeposit) || 0,
        area: form.area.trim(),
        address: form.address.trim(),
        instantBook: form.instantBook,
        images: resolvedUrls as [string, string, string],
        amenities: form.amenities,
        overview: form.overview.trim(),
        hostEmail: session.user.email,
        hostName: session.user.name || "Host",
        hostImage:session.user.image,
        createdAt: new Date().toISOString(),
      };

      // data send to backend
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/add-studio`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log(data);

      // console.log("New Studio Listing Submitted:", payload);
      // toast.success("Studio data prepared! Check console for submitted payload.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to upload studio images.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left Column: Studio Creation Form */}
      <div className="lg:col-span-7 rounded-3xl border border-border/80 bg-card text-card-foreground p-6 sm:p-8 lg:p-10 shadow-xs">
        <div className="border-b border-border/70 pb-6 mb-7">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Add a New Studio
          </h1>
          <div className="mt-1.5 text-sm text-muted-foreground flex gap-1">
            Edit, Update, Delete at
            <div className="text-amber-400 flex gap-1 text-sm">
              <Link href={"/bookings"}>
                Booking
              </Link>
              <MoveUpRight className="w-4 h-4"/>
            </div>
          </div>

          {/* Logged-in Host Email Pill */}
          <div className="mt-4 inline-flex items-center gap-2 rounded border border-border bg-muted/50 px-3 py-1 text-xs text-muted-foreground">
            <Mail className="h-3.5 w-3.5 text-[#15803d] dark:text-emerald-400" />
            <span>
              Publishing as:{" "}
              <strong className="font-medium text-foreground">
                {isPending
                  ? "Loading account..."
                  : session?.user?.email || "Not signed in"}
              </strong>
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Studio Title */}
          <div className="space-y-1.5">
            <label
              htmlFor="studio-title"
              className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
            >
              Studio Title *
            </label>
            <input
              id="studio-title"
              type="text"
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="e.g. Lumina Daylight Loft & Cyc Wall"
              className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors ${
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
                htmlFor="studio-category"
                className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
              >
                Category *
              </label>
              <select
                id="studio-category"
                value={form.category}
                onChange={(e) => updateField("category", e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground outline-none focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
              >
                {STUDIO_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="studio-capacity"
                className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
              >
                Max Capacity (Guests) *
              </label>
              <div className="relative">
                <Users className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="studio-capacity"
                  type="number"
                  min={1}
                  value={form.capacity}
                  onChange={(e) => updateField("capacity", e.target.value)}
                  className={`w-full rounded-xl border bg-background pl-10 pr-4 py-3 text-sm text-foreground outline-none transition-colors ${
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
                htmlFor="studio-rate"
                className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
              >
                Hourly Rate ($) *
              </label>
              <div className="relative">
                <DollarSign className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="studio-rate"
                  type="number"
                  min={1}
                  value={form.hourlyRate}
                  onChange={(e) => updateField("hourlyRate", e.target.value)}
                  className={`w-full rounded-xl border bg-background pl-9 pr-4 py-3 text-sm text-foreground outline-none transition-colors ${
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
                htmlFor="studio-deposit"
                className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
              >
                Security Deposit ($)
              </label>
              <div className="relative">
                <DollarSign className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="studio-deposit"
                  type="number"
                  min={0}
                  value={form.securityDeposit}
                  onChange={(e) =>
                    updateField("securityDeposit", e.target.value)
                  }
                  className="w-full rounded-xl border border-border bg-background pl-9 pr-4 py-3 text-sm text-foreground outline-none focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Area / Neighborhood & Full Street Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="studio-area"
                className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
              >
                Area / Neighborhood *
              </label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="studio-area"
                  type="text"
                  value={form.area}
                  onChange={(e) => updateField("area", e.target.value)}
                  placeholder="e.g. DUMBO, Brooklyn"
                  className={`w-full rounded-xl border bg-background pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors ${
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
                htmlFor="studio-address"
                className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
              >
                Full Street Address *
              </label>
              <input
                id="studio-address"
                type="text"
                value={form.address}
                onChange={(e) => updateField("address", e.target.value)}
                placeholder="e.g. 55 Washington Street, Suite 402"
                className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors ${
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

          {/* 3-Image Upload / Link Selector */}
          <ImageUploader
            images={images}
            onAddImages={handleAddImages}
            onRemoveImage={handleRemoveImage}
            error={errors.images}
          />

          {/* Amenities & Equipment */}
          <AmenitiesSelector
            selected={form.amenities}
            onToggle={handleToggleAmenity}
            onAddCustom={handleAddCustomAmenity}
          />

          {/* Studio Overview & Specs */}
          <div className="space-y-1.5">
            <label
              htmlFor="studio-overview"
              className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
            >
              Studio Overview &amp; Specs *
            </label>
            <textarea
              id="studio-overview"
              rows={4}
              value={form.overview}
              onChange={(e) => updateField("overview", e.target.value)}
              placeholder="Describe lighting orientation, ceiling height, blackout capabilities, sound damping, and house rules..."
              className={`w-full rounded-xl border bg-background p-4 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors resize-y ${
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
          <label className="cursor-pointer flex items-center justify-between rounded-2xl border border-border bg-background/60 p-4 hover:bg-accent/40 transition-colors">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                <Zap className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Enable Instant Book
                </p>
                <p className="text-xs text-muted-foreground">
                  Creators can book available slots immediately without manual
                  approval.
                </p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={form.instantBook}
              onChange={(e) => updateField("instantBook", e.target.checked)}
              className="h-4 w-4 accent-[#15803d] rounded cursor-pointer"
            />
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || isPending}
            className="cursor-pointer w-full rounded-full bg-[#15803d] hover:bg-[#166534] dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Uploading Images &amp; Publishing...</span>
              </>
            ) : (
              <span>Publish Studio Listing</span>
            )}
          </button>
        </form>
      </div>

      {/* Right Column: Live Card Preview */}
      <div className="lg:col-span-5">
        <StudioLivePreview form={form} images={images} />
      </div>
    </div>
  );
}
