import React, { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Studio } from "@/components/studios/studio-types";
import { MyStudiosManager } from "@/components/studios/my-studios/my-studios-manager";

function MyStudiosSkeleton() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 dark:bg-zinc-950 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6 animate-pulse">
        <div className="h-28 rounded-3xl border border-border bg-card" />
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-36 rounded-2xl border border-border bg-card"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

async function MyStudiosLoader() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const email = session?.user?.email;
  if (!email) {
    redirect("/login?callbackUrl=/dashboard/listings");
  }

  let userStudios: Studio[] = [];

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
    const res = await fetch(
      `${apiUrl}/studio/email/${encodeURIComponent(email)}`,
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
    console.error("Failed to fetch user studios:", error);
  }

  return <MyStudiosManager initialStudios={userStudios} userEmail={email} />;
}

const MyStudioListing = () => {
  return (
    <Suspense fallback={<MyStudiosSkeleton />}>
      <MyStudiosLoader />
    </Suspense>
  );
};

export default MyStudioListing;