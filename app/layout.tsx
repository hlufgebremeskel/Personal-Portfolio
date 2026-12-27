import { Geist_Mono, Instrument_Sans, Syne } from "next/font/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@/components/layout/analytics";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { profile } from "@/data";
import { SITE_TITLE, getSiteUrl } from "@/lib/seo";
import { cn } from "@/lib/utils";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_TITLE,
    template: `%s | ${profile.name}`,
  },
  description: profile.intro,
  openGraph: {
    title: SITE_TITLE,
    description: profile.intro,
    siteName: profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: profile.intro,
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(syne.variable, instrumentSans.variable, geistMono.variable)}
    >
      <body className="min-h-screen bg-ink font-sans text-sand antialiased">
        <a
          href="#main-content"
          className="sr-only rounded-control border border-reed bg-pool px-3 py-2 font-sans text-sm text-sand focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:outline-2 focus:outline-offset-2 focus:outline-aqua print:hidden"
        >
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
