import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="mx-auto flex w-full max-w-[780px] flex-col items-start gap-6 px-5 py-28 sm:px-8">
        <span className="font-mono text-xs text-mist">Error 404</span>
        <h1 className="font-display text-[clamp(3rem,8vw,5.5rem)] leading-none font-bold tracking-[-0.04em] text-sand">
          Page not found.
        </h1>
        <p className="max-w-[50ch] font-sans text-[1.0625rem] leading-relaxed text-mist">
          The page you requested does not exist or has been moved.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-control border border-aqua bg-aqua px-5 font-display text-[0.9375rem] font-medium text-accent-ink transition-opacity hover:opacity-85"
          >
            Go home
          </Link>
          <Link
            href="/projects"
            className="inline-flex h-10 items-center justify-center rounded-control border border-reed bg-pool px-5 font-display text-[0.9375rem] font-medium text-sand transition-colors hover:border-reed-strong hover:bg-elevated"
          >
            View projects
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
