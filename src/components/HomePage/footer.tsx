"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  MapPin,
  Mail,
  ShieldCheck,
  Clock,
} from "lucide-react";

const EXPLORE_LINKS = [
  { label: "Browse All Studios", href: "/studios" },
  { label: "List Your Studio", href: "/studios/new" },
  { label: "My Studio Listings", href: "/dashboard/listings" },
  { label: "My Bookings", href: "/bookings" },
];

const CATEGORY_LINKS = [
  { label: "Photo Studios", href: "/studios?category=photo-studio" },
  { label: "Film & Video Stages", href: "/studios?category=film-video-stage" },
  { label: "Podcast & Audio Rooms", href: "/studios?category=podcast-audio-room" },
  { label: "Daylight Lofts", href: "/studios?category=daylight-loft" },
];

const PLATFORM_LINKS = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About StudioSpace", href: "/#about-us" },
  { label: "Host Guidelines & FAQ", href: "/#faq" },
  { label: "Sign In / Register", href: "/login" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-card/80 dark:bg-zinc-950 text-foreground transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-8 sm:pt-16">
        {/* Top Host CTA Strip */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-emerald-600/20 bg-emerald-600/5 dark:border-emerald-500/20 dark:bg-emerald-500/5 p-6 sm:p-8">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#15803d] dark:text-emerald-400">
              <Clock className="h-3.5 w-3.5" />
              <span>Book or Host by the Hour</span>
            </span>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
              Have an inspiring creative workspace?
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Turn idle studio hours into steady income with instant hourly
              bookings.
            </p>
          </div>

          <Link
            href="/studios/new"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803d] hover:bg-[#166534] dark:bg-emerald-600 dark:hover:bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 shrink-0"
          >
            <span>List Your Space</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-border/70">
          {/* Brand Column (4 cols) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center"
            >
              <Image
                src="/logo.png"
                alt="StudioSpace Logo"
                width={150}
                height={36}
                className="w-36 lg:w-44 object-contain"
              />
            </Link>

            <p className="max-w-sm text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Curated photography studios, film stages, daylight lofts, and
              podcast rooms available to book by the hour—built for creators
              and production teams.
            </p>

            <div className="space-y-2 pt-1 text-xs text-muted-foreground">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#15803d] dark:text-emerald-400 shrink-0" />
                <span>Available across major creative districts</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#15803d] dark:text-emerald-400 shrink-0" />
                <span>support@studiospace.app</span>
              </p>
            </div>
          </div>

          {/* Explore Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-foreground">
              Marketplace
            </h3>
            <ul className="space-y-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-[#15803d] dark:hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-foreground">
              Studio Types
            </h3>
            <ul className="space-y-2.5">
              {CATEGORY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-[#15803d] dark:hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-foreground">
              Platform
            </h3>
            <ul className="space-y-2.5">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-[#15803d] dark:hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Trust Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} StudioSpace. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5 text-foreground/80">
              <ShieldCheck className="h-3.5 w-3.5 text-[#15803d] dark:text-emerald-400" />
              <span>Verified Hosts &amp; Instant Hourly Booking</span>
            </span>
            <Link
              href="/#faq"
              className="hover:text-foreground transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/#faq"
              className="hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}