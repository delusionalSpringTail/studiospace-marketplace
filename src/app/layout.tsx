import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Suspense } from "react";

import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/HomePage/Navbar";
import { Footer } from "@/components/HomePage/footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "StudioSpace",
  description: "Get places for all kind of work",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Suspense
            fallback={
              <div className="h-16 border-b border-border bg-background" />
            }
          >
            <Navbar />
          </Suspense>

          <main className="flex-1">{children}</main>

          <Suspense fallback={null}>
            <Footer />
          </Suspense>

          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}