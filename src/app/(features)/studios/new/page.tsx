import { AddStudioForm } from "@/components/studios/new/add-studio-form";


export default function AddNewStudioPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 dark:bg-zinc-950 text-foreground py-8 sm:py-12 transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AddStudioForm />
      </div>
    </main>
  );
}