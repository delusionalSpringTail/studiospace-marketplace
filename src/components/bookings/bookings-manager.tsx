"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { CalendarCheck2, Building2, Compass } from "lucide-react";
import { BookingRowCard } from "./booking-row-card";
import { StudioBooking } from "../studios/new/type";

interface BookingsManagerProps {
  initialBookings?: StudioBooking[];
  guestEmail: string;
}

type BookingFilter = "all" | "upcoming" | "past";

export function BookingsManager({
  initialBookings = [],
  guestEmail,
}: BookingsManagerProps) {
  const [bookings, setBookings] = useState<StudioBooking[]>(() =>
    Array.isArray(initialBookings) ? initialBookings : []
  );
  const [filter, setFilter] = useState<BookingFilter>("all");

  const todayStr = new Date().toISOString().split("T")[0];

  const filteredBookings = useMemo(() => {
    if (filter === "upcoming") {
      return bookings.filter((b) => (b.date || "") >= todayStr);
    }
    if (filter === "past") {
      return bookings.filter((b) => (b.date || "") < todayStr);
    }
    return bookings;
  }, [bookings, filter, todayStr]);

  const handleCancelBooking = async (bookingId: string) => {
    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const res = await fetch(`${apiUrl}/booking/${bookingId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to cancel booking.");
      }

      setBookings((prev) =>
        prev.filter((item) => (item._id || item.id) !== bookingId)
      );
      toast.success("Booking cancelled.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not cancel booking."
      );
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 dark:bg-zinc-950 text-foreground py-8 sm:py-12 transition-colors">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Top Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              My Bookings
            </h1>

            <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
              Sessions booked under{" "}
              <span className="font-medium text-foreground">{guestEmail}</span>{" "}
              •{" "}
              <span>
                {bookings.length}{" "}
                {bookings.length === 1 ? "booking" : "bookings"}
              </span>
            </p>
          </div>

          <Link
            href="/studios"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 shrink-0"
          >
            <Compass className="h-4 w-4" />
            <span>Explore Studios</span>
          </Link>
        </div>

        {/* Filter Tabs (Shown when user has bookings) */}
        {bookings.length > 0 && (
          <div className="flex items-center gap-2">
            {(
              [
                { label: "All Bookings", value: "all" },
                { label: "Upcoming", value: "upcoming" },
                { label: "Past", value: "past" },
              ] as const
            ).map((tab) => {
              const isActive = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setFilter(tab.value)}
                  className={`cursor-pointer rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors ${
                    isActive
                      ? "border-[#15803d] bg-[#15803d] text-white dark:border-emerald-600 dark:bg-emerald-600"
                      : "border-border bg-card text-muted-foreground hover:text-foreground hover:bg-accent/60"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Bookings List or Empty State */}
        {filteredBookings.length > 0 ? (
          <div className="flex flex-col gap-4">
            {filteredBookings.map((booking, index) => (
              <BookingRowCard
                key={
                  booking._id ||
                  booking.id ||
                  `${booking.studioId}-${booking.date}-${index}`
                }
                booking={booking}
                onCancel={handleCancelBooking}
              />
            ))}
          </div>
        ) : bookings.length > 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card/60 py-14 px-4 text-center">
            <p className="text-base font-semibold text-foreground">
              No {filter} bookings found
            </p>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              Switch back to All Bookings to see your full schedule.
            </p>
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="cursor-pointer mt-4 rounded-xl border border-border bg-background hover:bg-accent px-4 py-2 text-xs sm:text-sm font-medium text-foreground transition-colors"
            >
              Show All Bookings
            </button>
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-border bg-card/60 py-16 px-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/10 text-[#15803d] dark:text-emerald-400 mb-3">
              <CalendarCheck2 className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-foreground">
              You haven&apos;t booked any studios yet
            </h2>
            <p className="mx-auto mt-1.5 max-w-md text-xs sm:text-sm text-muted-foreground">
              Browse curated photo studios, podcast rooms, and production stages
              to reserve your next creative session by the hour.
            </p>
            <Link
              href="/studios"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <Building2 className="h-4 w-4" />
              <span>Browse Creative Studios</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}