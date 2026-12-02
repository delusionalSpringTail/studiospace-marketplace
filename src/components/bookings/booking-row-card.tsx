"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ArrowRight,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Hourglass,
  XCircle,
  Loader2,
} from "lucide-react";
import { StudioBooking } from "../studios/new/type";

interface BookingRowCardProps {
  booking: StudioBooking;
  onCancel?: (bookingId: string) => Promise<void>;
}

export function BookingRowCard({ booking, onCancel }: BookingRowCardProps) {
  const [confirmingCancel, setConfirmingCancel] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  const bookingId = booking._id || booking.id || "";

  const formattedDate = booking.date
    ? new Date(`${booking.date}T00:00:00`).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Date TBD";

  const todayStr = new Date().toISOString().split("T")[0];
  const isUpcoming = booking.date ? booking.date >= todayStr : true;
  const isAlreadyCancelled = booking.status?.toLowerCase() === "cancelled";
  const canCancel = Boolean(
    onCancel && bookingId && isUpcoming && !isAlreadyCancelled
  );

  const statusLabel =
    booking.status || (isUpcoming ? "Confirmed" : "Completed");

  const handleConfirmCancel = async () => {
    if (!onCancel || !bookingId || isCancelling) return;
    setIsCancelling(true);
    try {
      await onCancel(bookingId);
    } finally {
      setIsCancelling(false);
      setConfirmingCancel(false);
    }
  };

  return (
    <article className="group flex w-full flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 rounded-2xl border border-border/80 bg-card text-card-foreground p-5 sm:px-6 sm:py-5 shadow-xs transition-all duration-200 hover:border-emerald-600/40 dark:hover:border-emerald-500/40 hover:shadow-md">
      {/* Left: Date Badge + Studio & Schedule Details */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 min-w-0 flex-1">
        {/* Session Date & Time Box */}
        <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-2 rounded-2xl border border-emerald-600/20 bg-emerald-600/10 dark:border-emerald-400/20 dark:bg-emerald-500/10 px-4 py-3 sm:w-44 shrink-0 text-center">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#15803d] dark:text-emerald-400">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-foreground">
            <Clock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <span>
              {booking.startTime} ({booking.hours}{" "}
              {booking.hours === 1 ? "hr" : "hrs"})
            </span>
          </div>
        </div>

        {/* Studio Title, Host & Cost Breakdown */}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={`/studios/${booking.studioId}`}
              className="truncate text-base sm:text-lg font-bold tracking-tight text-foreground hover:text-[#15803d] dark:hover:text-emerald-400 transition-colors"
            >
              {booking.studioTitle}
            </Link>

            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                isAlreadyCancelled
                  ? "bg-red-500/15 text-red-600 dark:text-red-400"
                  : isUpcoming
                    ? "bg-emerald-600/15 text-[#15803d] dark:bg-emerald-500/20 dark:text-emerald-400"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {isAlreadyCancelled ? (
                <XCircle className="h-3 w-3" />
              ) : isUpcoming ? (
                <CheckCircle2 className="h-3 w-3" />
              ) : (
                <Hourglass className="h-3 w-3" />
              )}
              <span>{statusLabel}</span>
            </span>
          </div>

          {/* Host Email */}
          {booking.hostEmail && (
            <p className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground min-w-0">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#15803d] dark:text-emerald-400" />
              <span className="truncate">Host: {booking.hostEmail}</span>
            </p>
          )}

          {/* Rate & Deposit Summary */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs sm:text-sm text-muted-foreground">
            <span>
              ${booking.hourlyRate}/hr × {booking.hours}{" "}
              {booking.hours === 1 ? "hour" : "hours"}
            </span>

            {Number(booking.securityDeposit) > 0 && (
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#15803d] dark:text-emerald-400" />
                <span>${booking.securityDeposit} deposit</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right: Total Price & Actions */}
      <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4 sm:gap-5 pt-3.5 lg:pt-0 border-t lg:border-t-0 border-border/70 shrink-0">
        <div className="lg:text-right">
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Total Paid
          </p>
          <p className="text-lg sm:text-xl font-bold text-foreground">
            ${booking.totalAmount}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {confirmingCancel ? (
            <div className="flex items-center gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-3 py-1.5">
              <span className="text-xs font-medium text-red-600 dark:text-red-400">
                Cancel booking?
              </span>
              <button
                type="button"
                disabled={isCancelling}
                onClick={handleConfirmCancel}
                className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-red-600 hover:bg-red-700 px-2.5 py-1 text-xs font-semibold text-white transition-colors disabled:opacity-60"
              >
                {isCancelling ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  "Yes"
                )}
              </button>
              <button
                type="button"
                disabled={isCancelling}
                onClick={() => setConfirmingCancel(false)}
                className="cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                No
              </button>
            </div>
          ) : (
            <>
              {canCancel && (
                <button
                  type="button"
                  onClick={() => setConfirmingCancel(true)}
                  className="cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-600 hover:border-red-600 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-red-600 dark:text-red-400 hover:text-white dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-red-500/40"
                >
                  <XCircle className="h-4 w-4" />
                  <span>Cancel</span>
                </button>
              )}

              <Link
                href={`/studios/${booking.studioId}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-2xs transition-all duration-200 hover:translate-x-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              >
                <span>View Studio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>
      </div>
    </article>
  );
}