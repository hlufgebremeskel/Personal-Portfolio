"use client";

import { MotionConfig, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { StatusIndicator } from "@/components/layout/status-indicator";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Sheet } from "@/components/ui/sheet";
import { siteNavLinks } from "@/data";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  name: string;
  monogram: string;
  status: string;
  projectCount: number;
  skillGroupCount: number;
}

function isActiveRoute(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({
  name,
  monogram,
  status,
  projectCount,
  skillGroupCount,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const countByHref: Record<string, string | undefined> = {
    "/projects": String(projectCount).padStart(2, "0"),
    "/about": String(skillGroupCount).padStart(2, "0"),
  };

  return (
    <header className="sticky top-0 z-40 border-b border-header-line bg-header-bg print:hidden">
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-control font-display text-[1.0625rem] font-bold tracking-[-0.02em] text-header-fg transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-header-fg motion-reduce:transition-none"
        >
          <span className="whitespace-nowrap">{name}</span>
          <span
            aria-hidden="true"
            className="font-mono text-[0.6875rem] font-normal text-header-muted"
          >
            ({monogram})
          </span>
        </Link>

        <MotionConfig reducedMotion="user">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {siteNavLinks.map((link) => {
              const active = isActiveRoute(pathname, link.href);
              const count = countByHref[link.href];
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex items-baseline gap-0.5 rounded-control px-3 py-2 font-sans text-[0.875rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-header-fg motion-reduce:transition-none",
                    active
                      ? "text-header-fg"
                      : "text-header-muted hover:text-header-fg",
                  )}
                >
                  <span>{link.label}</span>
                  {count ? (
                    <sup className="font-mono text-[0.625rem] opacity-80">
                      ({count})
                    </sup>
                  ) : null}
                  {active ? (
                    <motion.span
                      layoutId="site-nav-underline"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 500, damping: 42 }}
                      className="absolute right-3 bottom-1 left-3 h-[1.5px] bg-header-fg"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </MotionConfig>

        <div className="flex items-center gap-2.5">
          <ThemeToggle compact onHero />
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
            className="inline-flex h-9 w-11 flex-col items-end justify-center gap-1.5 rounded-control border border-header-line px-2 text-header-fg transition-colors hover:border-header-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-header-fg md:hidden"
          >
            <span className="block h-[1.5px] w-full bg-current" aria-hidden="true" />
            <span className="block h-[1.5px] w-2/3 bg-current" aria-hidden="true" />
          </button>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen} title={name}>
        <div className="flex flex-1 flex-col justify-between gap-8">
          <nav aria-label="Mobile navigation">
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {siteNavLinks.map((link, index) => {
                const active = isActiveRoute(pathname, link.href);
                const count = countByHref[link.href];
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-control border-b border-reed py-3.5 font-display text-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none",
                        active
                          ? "font-semibold text-sand"
                          : "font-normal text-mist hover:text-sand",
                      )}
                    >
                      <span>
                        {link.label}
                        {count ? (
                          <sup className="ml-1 font-mono text-xs text-aqua">
                            ({count})
                          </sup>
                        ) : null}
                      </span>
                      <span className="font-mono text-xs text-mist">0{index + 1}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-4 border-t border-reed pt-5">
            <StatusIndicator status={status} />
            <ThemeToggle />
          </div>
        </div>
      </Sheet>
    </header>
  );
}
