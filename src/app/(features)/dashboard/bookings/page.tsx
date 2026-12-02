import React, { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { BookingsManager } from "@/components/bookings/bookings-manager";
import { StudioBooking } from "@/components/studios/new/type";

function BookingsSkeleton() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 dark:bg-zinc-950 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6 animate-pulse">
        <div className="h-28 rounded-3xl border border-border bg-card" />
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-28 rounded-2xl border border-border bg-card"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

async function BookingsLoader() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const email = session?.user?.email;
  if (!email) {
    redirect("/login?callbackUrl=/bookings");
  }

  let userBookings: StudioBooking[] = [];

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
    const res = await fetch(
      `${apiUrl}/booking/${encodeURIComponent(email)}`,
      { cache: "no-store" }
    );

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        userBookings = data;
      } else if (Array.isArray(data?.bookings)) {
        userBookings = data.bookings;
      } else if (Array.isArray(data?.data)) {
        userBookings = data.data;
      }
    }
  } catch (error) {
    console.error("Failed to fetch guest bookings:", error);
  }

  return <BookingsManager initialBookings={userBookings} guestEmail={email} />;
}

export default function BookingsPage() {
  return (
    <Suspense fallback={<BookingsSkeleton />}>
      <BookingsLoader />
    </Suspense>
  );
}