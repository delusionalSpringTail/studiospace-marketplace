import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Users,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Mail,
  CalendarDays,
  Building2,
} from "lucide-react";
import { Studio, formatCategoryLabel } from "../studio-types";
import { StudioGallery } from "./studio-gallery";
import { StudioBookingCard } from "./studio-booking-card";
import { StudioOwnerActions } from "./studio-owner-actions";

interface StudioDetailsViewProps {
  studio: Studio;
}

export function StudioDetailsView({ studio }: StudioDetailsViewProps) {
  const studioId = studio._id || studio.id || "";
  const amenities = Array.isArray(studio.amenities) ? studio.amenities : [];
  const hostInitial = (studio.hostName?.trim().charAt(0) || "H").toUpperCase();
  const listedDate = studio.createdAt
    ? new Date(studio.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 dark:bg-zinc-950 text-foreground transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
        {/* Top Navigation & Owner Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/studios"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to all studios</span>
          </Link>

          <StudioOwnerActions
            studioId={studioId}
            hostEmail={studio.hostEmail}
          />
        </div>

        {/* Title & Location Header */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-full border border-emerald-600/20 bg-emerald-600/10 dark:border-emerald-400/20 dark:bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-[#15803d] dark:text-emerald-400">
              {formatCategoryLabel(studio.category)}
            </span>

            {studio.instantBook && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                <Zap className="h-3.5 w-3.5 fill-current" />
                <span>Instant Book</span>
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
            {studio.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#15803d] dark:text-emerald-400 shrink-0" />
              <span>
                {studio.area}
                {studio.address ? ` — ${studio.address}` : ""}
              </span>
            </span>

            <span>•</span>

            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 shrink-0" />
              <span>Up to {studio.capacity} guests</span>
            </span>
          </div>
        </div>

        {/* 3-Image Interactive Gallery */}
        <StudioGallery images={studio.images} title={studio.title} />

        {/* Main 2-Column Content & Sticky Booking Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-2">
          {/* Left Column: Host Info, Overview & Amenities */}
          <div className="lg:col-span-7 space-y-6">
            {/* Key Specs Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-2xl border border-border/80 bg-card p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <Users className="h-4 w-4 text-[#15803d] dark:text-emerald-400" />
                  <span>Max Capacity</span>
                </div>
                <p className="mt-1.5 text-base sm:text-lg font-bold text-foreground">
                  {studio.capacity} Guests
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-[#15803d] dark:text-emerald-400" />
                  <span>Security Deposit</span>
                </div>
                <p className="mt-1.5 text-base sm:text-lg font-bold text-foreground">
                  {Number(studio.securityDeposit) > 0
                    ? `$${studio.securityDeposit}`
                    : "None"}
                </p>
              </div>

              <div className="col-span-2 sm:col-span-1 rounded-2xl border border-border/80 bg-card p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <Building2 className="h-4 w-4 text-[#15803d] dark:text-emerald-400" />
                  <span>Space Type</span>
                </div>
                <p className="mt-1.5 text-base sm:text-lg font-bold text-foreground truncate">
                  {formatCategoryLabel(studio.category)}
                </p>
              </div>
            </div>

            {/* Studio Overview & Specs */}
            <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-3">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                About this space
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                {studio.overview ||
                  "No detailed overview provided for this studio."}
              </p>
            </div>

            {/* Amenities & Included Equipment */}
            {amenities.length > 0 && (
              <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-4">
                <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                  Amenities &amp; Included Gear
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {amenities.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-background/60 px-3.5 py-2.5 text-sm font-medium text-foreground"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#15803d] dark:text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Location & Host Card */}
            <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {studio.hostImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={studio.hostImage}
                    alt={studio.hostName || "Studio Host"}
                    className="h-12 w-12 shrink-0 rounded-full object-cover border border-emerald-600/25 dark:border-emerald-400/25"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-600/15 dark:bg-emerald-500/20 text-[#15803d] dark:text-emerald-400 font-bold text-lg border border-emerald-600/20">
                    {hostInitial}
                  </div>
                )}

                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Hosted by
                  </p>
                  <h3 className="text-base font-bold text-foreground">
                    {studio.hostName || "Verified Studio Host"}
                  </h3>
                  {studio.hostEmail && (
                    <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                      <Mail className="h-3.5 w-3.5" />
                      <span>{studio.hostEmail}</span>
                    </p>
                  )}
                </div>
              </div>

              {listedDate && (
                <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CalendarDays className="h-3.5 w-3.5" />
                  <span>Listed on {listedDate}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Sticky Booking Card */}
          <div className="lg:col-span-5">
            <StudioBookingCard studio={studio} />
          </div>
        </div>
      </div>
    </div>
  );
}