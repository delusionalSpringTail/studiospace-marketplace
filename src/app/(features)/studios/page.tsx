import React, { Suspense } from "react";
import { StudiosExplorer } from "@/components/studios/studios-explorer";
import { Studio } from "@/components/studios/studio-types";

function StudiosPageSkeleton() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 dark:bg-zinc-950">
      <div className="border-b border-border/70 py-16 px-4 text-center space-y-3">
        <div className="mx-auto h-6 w-44 rounded-full bg-muted animate-pulse" />
        <div className="mx-auto h-10 w-80 max-w-full rounded-xl bg-muted animate-pulse" />
        <div className="mx-auto h-4 w-96 max-w-full rounded bg-muted animate-pulse" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="h-28 w-full rounded-2xl border border-border bg-card animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-border bg-card animate-pulse"
            >
              <div className="aspect-[16/10] w-full bg-muted" />
              <div className="p-5 space-y-3">
                <div className="h-5 w-3/4 rounded bg-muted" />
                <div className="h-4 w-1/2 rounded bg-muted" />
                <div className="h-4 w-2/3 rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

async function StudiosData() {
  let studiosList: Studio[] = [];

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/studios`, {
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        studiosList = data;
      } else if (Array.isArray(data?.studios)) {
        studiosList = data.studios;
      } else if (Array.isArray(data?.data)) {
        studiosList = data.data;
      }
    }
  } catch (error) {
    console.error("Failed to fetch studios:", error);
  }

  return <StudiosExplorer initialStudios={studiosList} />;
}

export default function StudiosPage() {
  return (
    <Suspense fallback={<StudiosPageSkeleton />}>
      <StudiosData />
    </Suspense>
  );
}