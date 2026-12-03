"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  Zap,
  ShieldCheck,
  Calendar,
  Clock,
  Users,
  ArrowRight,
  Loader,
} from "lucide-react";
import { getJwtToken, useSession } from "@/lib/auth-client";
import { Studio } from "../studio-types";

interface StudioBookingCardProps {
  studio: Studio;
}

export function StudioBookingCard({ studio }: StudioBookingCardProps) {
  const { data: session } = useSession();
  const router = useRouter();

  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);
  const [startTime, setStartTime] = useState("10:00");
  const [hours, setHours] = useState(3);
  const [isBooking, setIsBooking] = useState(false);

  const hourlyRate = Number(studio.hourlyRate) || 0;
  const securityDeposit = Number(studio.securityDeposit) || 0;
  const subtotal = hourlyRate * hours;
  const totalAmount = subtotal + securityDeposit;
  const studioId = studio._id || studio.id || "";

  const handleBookNow = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!session?.user?.email) {
      toast.error("Please log in to book this studio.");
      router.push(`/login?callbackUrl=/studios/${studioId}`);
      return;
    }

    if (!date) {
      toast.error("Please select a booking date.");
      return;
    }

    setIsBooking(true);
    try {
      const bookingPayload = {
        studioId,
        studioTitle: studio.title,
        hostEmail: studio.hostEmail,
        guestEmail: session.user.email,
        guestName: session.user.name,
        date,
        startTime,
        hours,
        hourlyRate,
        securityDeposit,
        totalAmount,
      };

      const token = await getJwtToken();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/booking`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(bookingPayload),
      });

      toast.success(
        `Booking initiated for ${hours} hr${hours > 1 ? "s" : ""} on ${date}!`,
      );
      router.push("/dashboard/bookings");
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="lg:sticky lg:top-24 rounded-3xl border border-border/80 bg-card text-card-foreground p-6 sm:p-7 shadow-sm">
      {/* Top Price & Instant Book Header */}
      <div className="flex items-baseline justify-between gap-2 pb-5 border-b border-border/70">
        <div>
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            ${hourlyRate}
          </span>
          <span className="text-sm text-muted-foreground"> / hour</span>
        </div>

        {studio.instantBook && (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
            <Zap className="h-3.5 w-3.5 fill-current" />
            <span>Instant book</span>
          </span>
        )}
      </div>

      {/* Booking Form */}
      <form onSubmit={handleBookNow} className="mt-5 space-y-4">
        {/* Date Picker */}
        <div className="space-y-1.5">
          <label
            htmlFor="booking-date"
            className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
          >
            Session Date
          </label>
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              id="booking-date"
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-border bg-background pl-10 pr-3.5 py-2.5 text-sm text-foreground outline-none focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Start Time & Duration */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label
              htmlFor="booking-start"
              className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
            >
              Start Time
            </label>
            <div className="relative">
              <Clock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                id="booking-start"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full rounded-xl border border-border bg-background pl-9 pr-2.5 py-2.5 text-sm text-foreground outline-none focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="booking-hours"
              className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground"
            >
              Duration
            </label>
            <select
              id="booking-hours"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="cursor-pointer w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-[#15803d] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#15803d] dark:focus:ring-emerald-500"
            >
              {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((hr) => (
                <option key={hr} value={hr}>
                  {hr} {hr === 1 ? "hour" : "hours"}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="rounded-2xl border border-border/70 bg-muted/40 dark:bg-zinc-900/70 p-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between text-muted-foreground">
            <span>
              ${hourlyRate} × {hours} {hours === 1 ? "hour" : "hours"}
            </span>
            <span className="font-medium text-foreground">${subtotal}</span>
          </div>

          {securityDeposit > 0 && (
            <div className="flex items-center justify-between text-muted-foreground">
              <span>Refundable security deposit</span>
              <span className="font-medium text-foreground">
                ${securityDeposit}
              </span>
            </div>
          )}

          <div className="pt-2.5 border-t border-border/70 flex items-center justify-between font-bold text-base text-foreground">
            <span>Total</span>
            <span>${totalAmount}</span>
          </div>
        </div>

        {/* Book Now CTA Button */}
        <button
          type="submit"
          disabled={isBooking}
          className="cursor-pointer w-full rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 py-3.5 px-5 text-sm sm:text-base font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {isBooking ? (
            <>
              <Loader className="h-4 w-4 animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <span>Book Now</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {/* Reassurance Footer */}
      <div className="mt-4 pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-[#15803d] dark:text-emerald-400 shrink-0" />
          <span>Conflict-free mutex lock</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <Users className="h-3.5 w-3.5" />
          <span>Max {studio.capacity}</span>
        </span>
      </div>
    </div>
  );
}
