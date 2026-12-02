"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  DollarSign,
  Users,
  Zap,
  Plus,
  ArrowRight,
  CalendarCheck2,
  LayoutList,
  MapPin,
  ImageIcon,
} from "lucide-react";
import { Studio, formatCategoryLabel } from "@/components/studios/studio-types";

interface DashboardUser {
  name?: string | null;
  email: string;
  image?: string | null;
}

interface DashboardOverviewProps {
  user: DashboardUser;
  studios?: Studio[];
}

export function DashboardOverview({
  user,
  studios = [],
}: DashboardOverviewProps) {
  const studioList = Array.isArray(studios) ? studios : [];

  // Summary metrics derived from user's listed studios
  const totalStudios = studioList.length;
  const totalCapacity = studioList.reduce(
    (sum, item) => sum + (Number(item.capacity) || 0),
    0
  );
  const avgHourlyRate =
    totalStudios > 0
      ? Math.round(
          studioList.reduce(
            (sum, item) => sum + (Number(item.hourlyRate) || 0),
            0
          ) / totalStudios
        )
      : 0;
  const instantBookCount = studioList.filter((item) => item.instantBook).length;

  const recentStudios = studioList.slice(0, 3);
  const userInitial = (
    user.name?.trim().charAt(0) ||
    user.email.charAt(0) ||
    "U"
  ).toUpperCase();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 dark:bg-zinc-950 text-foreground py-8 sm:py-12 transition-colors">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-4 min-w-0">
            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.image}
                alt={user.name || "User avatar"}
                className="h-14 w-14 shrink-0 rounded-2xl object-cover border border-emerald-600/25 dark:border-emerald-400/25"
              />
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-600/15 dark:bg-emerald-500/20 text-[#15803d] dark:text-emerald-400 font-bold text-xl border border-emerald-600/20">
                {userInitial}
              </div>
            )}

            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground truncate">
                Welcome back{user.name ? `, ${user.name}` : ""}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground truncate">
                {user.email}
              </p>
            </div>
          </div>

          <Link
            href="/studios/new"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Studio</span>
          </Link>
        </div>

        {/* 4 Simple Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Listed Studios
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600/10 dark:bg-emerald-500/15 text-[#15803d] dark:text-emerald-400">
                <Building2 className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {totalStudios}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Active spaces on StudioSpace
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Avg. Hourly Rate
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600/10 dark:bg-emerald-500/15 text-[#15803d] dark:text-emerald-400">
                <DollarSign className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              ${avgHourlyRate}
              <span className="text-sm font-normal text-muted-foreground">
                {" "}
                / hr
              </span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Across your published listings
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Total Capacity
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600/10 dark:bg-emerald-500/15 text-[#15803d] dark:text-emerald-400">
                <Users className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {totalCapacity}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Combined guest capacity
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Instant Book
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                <Zap className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {instantBookCount}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Ready for immediate booking
            </p>
          </div>
        </div>

        {/* Quick Navigation Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/dashboard/listings"
            className="group flex items-center justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-xs transition-all hover:border-emerald-600/40 dark:hover:border-emerald-500/40 hover:shadow-md"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600/10 dark:bg-emerald-500/15 text-[#15803d] dark:text-emerald-400">
                <LayoutList className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-foreground group-hover:text-[#15803d] dark:group-hover:text-emerald-400 transition-colors">
                  My Studio Listings
                </h2>
                <p className="text-xs text-muted-foreground">
                  View and manage your {totalStudios}{" "}
                  {totalStudios === 1 ? "space" : "spaces"}
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
          </Link>

          <Link
            href="/dashboard/bookings"
            className="group flex items-center justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-xs transition-all hover:border-emerald-600/40 dark:hover:border-emerald-500/40 hover:shadow-md"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600/10 dark:bg-emerald-500/15 text-[#15803d] dark:text-emerald-400">
                <CalendarCheck2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-foreground group-hover:text-[#15803d] dark:group-hover:text-emerald-400 transition-colors">
                  Bookings
                </h2>
                <p className="text-xs text-muted-foreground">
                  Track upcoming hourly sessions
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
          </Link>

          <Link
            href="/studios"
            className="group flex items-center justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-xs transition-all hover:border-emerald-600/40 dark:hover:border-emerald-500/40 hover:shadow-md"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600/10 dark:bg-emerald-500/15 text-[#15803d] dark:text-emerald-400">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-foreground group-hover:text-[#15803d] dark:group-hover:text-emerald-400 transition-colors">
                  Explore Marketplace
                </h2>
                <p className="text-xs text-muted-foreground">
                  Browse all available studios
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
          </Link>
        </div>

        {/* Recent Studios Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                Your Recent Studios
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Quick access to your latest published workspaces
              </p>
            </div>

            {totalStudios > 0 && (
              <Link
                href="/dashboard/listings"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#15803d] dark:text-emerald-400 hover:underline"
              >
                <span>View All ({totalStudios})</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          {recentStudios.length > 0 ? (
            <div className="space-y-3">
              {recentStudios.map((studio, index) => {
                const studioId = studio._id || studio.id || "";
                const coverImage = Array.isArray(studio.images)
                  ? studio.images[0]
                  : "";

                return (
                  <div
                    key={studioId || `${studio.title}-${index}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs transition-all hover:border-emerald-600/40 dark:hover:border-emerald-500/40"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="relative h-24 w-32 sm:w-40 shrink-0 bg-muted overflow-hidden">
                        {coverImage ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={coverImage}
                            alt={studio.title}
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                            <ImageIcon className="h-5 w-5 opacity-50" />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 py-2 pr-2 space-y-1">
                        <span className="inline-block rounded-full bg-emerald-600/10 dark:bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#15803d] dark:text-emerald-400">
                          {formatCategoryLabel(studio.category)}
                        </span>
                        <h3 className="truncate text-sm sm:text-base font-bold text-foreground">
                          {studio.title}
                        </h3>
                        <p className="flex items-center gap-1.5 text-xs text-muted-foreground truncate">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#15803d] dark:text-emerald-400" />
                          <span className="truncate">{studio.area}</span>
                          <span>•</span>
                          <span className="font-semibold text-foreground">
                            ${studio.hourlyRate}/hr
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="px-4 pb-3 sm:py-0 sm:pr-5 flex justify-end shrink-0">
                      <Link
                        href={`/studios/${studioId}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background hover:bg-accent px-3.5 py-2 text-xs font-semibold text-foreground transition-colors"
                      >
                        <span>Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-border bg-card/60 py-14 px-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/10 text-[#15803d] dark:text-emerald-400 mb-3">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-foreground">
                No studios listed yet
              </h3>
              <p className="mx-auto mt-1 max-w-md text-xs sm:text-sm text-muted-foreground">
                Publish your first creative space to start managing listings and
                hourly bookings from your dashboard.
              </p>
              <Link
                href="/studios/new"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Add Your First Studio</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}