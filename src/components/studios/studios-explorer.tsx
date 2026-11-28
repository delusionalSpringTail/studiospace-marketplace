"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  Building2,
  ChevronDown,
} from "lucide-react";
import {
  Studio,
  CATEGORY_OPTIONS,
  toCategorySlug,
} from "./studio-types";
import { StudioCard } from "./studio-card";

interface StudiosExplorerProps {
  initialStudios: Studio[];
}

type PriceSortOption = "" | "low-to-high" | "high-to-low";

export function StudiosExplorer({ initialStudios }: StudiosExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceSort, setPriceSort] = useState<PriceSortOption>("");

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "" ||
    priceSort !== "";

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setPriceSort("");
  };

  const filteredStudios = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = initialStudios.filter((studio) => {
      const matchesSearch =
        query === "" ||
        studio.title?.toLowerCase().includes(query) ||
        studio.area?.toLowerCase().includes(query) ||
        studio.address?.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === "" ||
        toCategorySlug(studio.category || "") === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    if (priceSort === "low-to-high") {
      return [...filtered].sort(
        (a, b) => Number(a.hourlyRate) - Number(b.hourlyRate)
      );
    }

    if (priceSort === "high-to-low") {
      return [...filtered].sort(
        (a, b) => Number(b.hourlyRate) - Number(a.hourlyRate)
      );
    }

    return filtered;
  }, [initialStudios, searchQuery, selectedCategory, priceSort]);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 dark:bg-zinc-950 text-foreground transition-colors">
      {/* Top Hero Header */}
      <section className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-emerald-500/10 via-background to-background dark:from-emerald-950/35 dark:via-zinc-950 dark:to-zinc-950 py-14 sm:py-18 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
        >
          <div className="h-[260px] w-[680px] rounded-full bg-emerald-500/12 blur-3xl" />
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-600/20 bg-emerald-600/10 dark:border-emerald-400/20 dark:bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold tracking-[0.16em] uppercase text-[#15803d] dark:text-emerald-400">
            Find your creative space
          </span>

          <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12]">
            Explore Creative Studios
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
            Discover inspiring spaces, connect with creative hosts, and find the
            perfect studio for your next project.
          </p>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Filter Bar Card */}
        <div className="rounded-2xl border border-border/80 bg-card dark:bg-zinc-900/90 p-5 sm:p-6 shadow-xs">
          <div className="flex items-center gap-2.5 mb-4">
            <SlidersHorizontal className="h-4 w-4 text-[#15803d] dark:text-emerald-400" />
            <h2 className="text-sm sm:text-base font-semibold text-foreground">
              Find Your Perfect Studio
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {/* 1. Search by Name or Location */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by studio name or location..."
                aria-label="Search by studio name or location"
                className="w-full rounded-xl border border-border bg-background pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500 transition-colors"
              />
            </div>

            {/* 2. Category Filter with Properly Padded Chevron */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter by category"
                className="cursor-pointer w-full appearance-none rounded-xl border border-border bg-background pl-3.5 pr-10 py-2.5 text-sm font-medium text-foreground outline-none focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500 transition-colors"
              >
                <option value="">All Categories</option>
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>

            {/* 3. Price Sort Filter with Properly Padded Chevron */}
            <div className="relative">
              <select
                value={priceSort}
                onChange={(e) =>
                  setPriceSort(e.target.value as PriceSortOption)
                }
                aria-label="Sort by price"
                className="cursor-pointer w-full appearance-none rounded-xl border border-border bg-background pl-3.5 pr-10 py-2.5 text-sm font-medium text-foreground outline-none focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500 transition-colors"
              >
                <option value="">Sort by Price</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </div>

        {/* Results Header & Clear Filters Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Available Studios
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Showing {filteredStudios.length} of {initialStudios.length}{" "}
              {initialStudios.length === 1 ? "studio" : "studios"}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClearFilters}
            disabled={!hasActiveFilters}
            className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              hasActiveFilters
                ? "cursor-pointer border-emerald-600/40 bg-emerald-600/10 text-[#15803d] hover:bg-emerald-600/20 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-400 dark:hover:bg-emerald-500/20"
                : "border-border bg-card/60 text-muted-foreground/60 cursor-not-allowed"
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Clear Filters</span>
          </button>
        </div>

        {/* 3-Column Studios Grid */}
        {filteredStudios.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudios.map((studio, index) => (
              <StudioCard
                key={studio._id || studio.id || `${studio.title}-${index}`}
                studio={studio}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card/60 py-16 px-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground mb-3">
              <Building2 className="h-6 w-6" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-foreground">
              No studios matched your filters
            </h3>
            <p className="mx-auto mt-1 max-w-md text-xs sm:text-sm text-muted-foreground">
              Try adjusting your search keywords or reset the category and price
              filters to see all available spaces.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="cursor-pointer mt-5 inline-flex items-center gap-2 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}