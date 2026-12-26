import type { Metadata } from "next";
import { profile, socials } from "@/data";
import { isPresent } from "@/lib/utils";

export const SITE_TITLE =
  "Hluf Gebremeskel | Software Engineer and Full-Stack Developer";

/**
 * Returns the canonical site URL from NEXT_PUBLIC_SITE_URL, falling back to localhost
 * so builds and local previews succeed when the variable is unset.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) {
    return "http://localhost:3000";
  }

  try {
    const parsed = new URL(configured);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.origin;
    }
  } catch {
    // Fall back quietly to localhost when NEXT_PUBLIC_SITE_URL is malformed.
  }

  return "http://localhost:3000";
}

export function buildCanonicalUrl(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return new URL(normalized, getSiteUrl()).toString();
}

export function buildPageMetadata({
  title,
  description,
  pathname,
}: {
  title?: string;
  description: string;
  pathname: string;
}): Metadata {
  const resolvedTitle = title ?? SITE_TITLE;
  const canonicalUrl = buildCanonicalUrl(pathname);

  return {
    title: title
      ? { absolute: `${title} | ${profile.name}` }
      : { absolute: SITE_TITLE },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: resolvedTitle,
      description,
      url: canonicalUrl,
      siteName: profile.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
    },
  };
}

/**
 * Builds Person JSON-LD structured data without email, phone, or date of birth.
 */
export function buildPersonJsonLd() {
  const sameAs = socials
    .filter((item) => item.id !== "email" && isPresent(item.href))
    .map((item) => item.href);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.role,
    url: getSiteUrl(),
    sameAs,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Mekelle University",
    },
  };
}
