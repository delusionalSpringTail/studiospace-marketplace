import React, { Suspense } from "react";
import { ProfileSettings } from "@/components/profile/profile-settings";

function ProfileSettingsSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-32 rounded-3xl border border-border bg-card" />
      <div className="h-64 rounded-3xl border border-border bg-card" />
    </div>
  );
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-foreground transition-colors">
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <Suspense fallback={<ProfileSettingsSkeleton />}>
          <ProfileSettings />
        </Suspense>
      </main>
    </div>
  );
}