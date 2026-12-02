import AboutUs from "@/components/HomePage/AboutUs";
import Banner from "@/components/HomePage/Banner";
import FAQ from "@/components/HomePage/FAQ";
import {
  FeaturedStudios,
  FeaturedStudiosSkeleton,
} from "@/components/HomePage/featured-studios";
import HowItWorks from "@/components/HomePage/HowItWorks";
import { Suspense } from "react";

export default function HomePage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background text-foreground">
      <Banner />
      <HowItWorks></HowItWorks>
      <Suspense fallback={<FeaturedStudiosSkeleton />}>
        <FeaturedStudios />
      </Suspense>
      <AboutUs></AboutUs>
      <FAQ></FAQ>
    </main>
  );
}
