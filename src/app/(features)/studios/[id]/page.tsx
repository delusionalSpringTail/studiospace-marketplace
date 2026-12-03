import React, { Suspense } from "react";
import Link from "next/link";
import { Building2, ArrowLeft } from "lucide-react";
import { Studio } from "@/components/studios/studio-types";
import { StudioDetailsView } from "@/components/studios/details/studio-details-view";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

function StudioDetailSkeleton() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-pulse">
        <div className="h-4 w-36 rounded bg-muted" />
        <div className="space-y-2">
          <div className="h-6 w-28 rounded-full bg-muted" />
          <div className="h-9 w-2/3 rounded-xl bg-muted" />
          <div className="h-4 w-1/2 rounded bg-muted" />
        </div>
        <div className="aspect-video max-h-105 w-full rounded-3xl bg-muted" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 h-72 rounded-3xl bg-card border border-border" />
          <div className="lg:col-span-5 h-80 rounded-3xl bg-card border border-border" />
        </div>
      </div>
    </div>
  );
}

async function StudioDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let studio: Studio | null = null;

  try {
    // const tokenRes = await auth.api.getToken({
    //   headers: await headers(),
    // });
    // const jwtToken = tokenRes?.token;

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
    const res = await fetch(`${apiUrl}/studio/id/${id}`, {
      cache: "no-store",
      headers: {
        // authorization: `Bearer ${jwtToken}`,
      },
    });

    if (res.ok) {
      const result = await res.json();
      studio = result?.studio || result?.data || result || null;
    }
  } catch (error) {
    console.error("Failed to fetch studio details:", error);
  }

  if (!studio || !studio.title) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 text-center bg-background text-foreground">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground mb-4">
          <Building2 className="h-7 w-7" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Studio not found</h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          This studio listing may have been removed or the link is incorrect.
        </p>
        <Link
          href="/studios"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Explore Studios</span>
        </Link>
      </div>
    );
  }

  return <StudioDetailsView studio={studio} />;
}

export default function StudioDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<StudioDetailSkeleton />}>
      <StudioDetailLoader params={params} />
    </Suspense>
  );
}
