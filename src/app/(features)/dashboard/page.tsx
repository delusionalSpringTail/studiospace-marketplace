import React, { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Studio } from "@/components/studios/studio-types";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";

function DashboardSkeleton() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 dark:bg-zinc-950 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8 animate-pulse">
        <div className="h-28 rounded-3xl border border-border bg-card" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="h-32 rounded-2xl border border-border bg-card"
            />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-20 rounded-2xl border border-border bg-card"
            />
          ))}
        </div>
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, idx) => (
            <div
              key={idx}
              className="h-24 rounded-2xl border border-border bg-card"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

async function DashboardLoader() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;
  if (!user?.email) {
    redirect("/login?callbackUrl=/dashboard");
  }

  let userStudios: Studio[] = [];

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
    const res = await fetch(
      `${apiUrl}/studio/email/${encodeURIComponent(user.email)}`,
      { cache: "no-store" }
    );

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        userStudios = data;
      } else if (Array.isArray(data?.studios)) {
        userStudios = data.studios;
      } else if (Array.isArray(data?.data)) {
        userStudios = data.data;
      }
    }
  } catch (error) {
    console.error("Failed to load dashboard studios:", error);
  }

  return (
    <DashboardOverview
      user={{
        name: user.name,
        email: user.email,
        image: user.image,
      }}
      studios={userStudios}
    />
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardLoader />
    </Suspense>
  );
}