import { ArrowUpRight, Asterisk } from "lucide-react";
import Link from "next/link";
import { LocalClock } from "@/components/layout/local-clock";
import { StatusIndicator } from "@/components/layout/status-indicator";
import { siteNavLinks, type Profile, type SocialLink } from "@/data";
import { isPresent } from "@/lib/utils";

interface SiteFooterProps {
  profile: Profile;
  socials: ReadonlyArray<SocialLink>;
}

export function SiteFooter({ profile, socials }: SiteFooterProps) {
  const year = new Date().getFullYear();
  const visibleSocials = socials.filter((item) => isPresent(item.href));

  return (
    <footer className="border-t border-reed bg-pool print:hidden">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-12 px-5 pt-16 pb-10 sm:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-aqua">
              <Asterisk className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="text-mist">Available for opportunities</span>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="w-fit font-display text-[clamp(1.125rem,2vw,1.5rem)] font-semibold tracking-[-0.02em] [overflow-wrap:anywhere] text-sand underline decoration-reed-strong underline-offset-4 transition-colors hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
            >
              {profile.email}
            </a>
            <StatusIndicator status={profile.status} />
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-mono text-xs font-medium tracking-[0.06em] text-mist">
              Navigation
            </h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {siteNavLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="inline-flex items-center gap-1.5 rounded-control font-sans text-[0.9375rem] text-sand transition-colors hover:text-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-mono text-xs font-medium tracking-[0.06em] text-mist">
              Connect
            </h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {visibleSocials.map((item) => {
                const isExternal = item.id !== "email";
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer noopener" : undefined}
                      className="group inline-flex items-center gap-1.5 rounded-control font-sans text-[0.9375rem] text-sand transition-colors hover:text-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
                    >
                      <span>{item.label}</span>
                      {isExternal ? (
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-mist transition-colors group-hover:text-aqua"
                          aria-hidden="true"
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-mono text-xs font-medium tracking-[0.06em] text-mist">
              Location
            </h2>
            <p className="font-sans text-[0.9375rem] text-sand">{profile.location}</p>
            <LocalClock />
          </div>
        </div>

        <div className="overflow-hidden border-t border-reed pt-6">
          <p
            aria-hidden="true"
            className="font-display text-[clamp(2.25rem,8.5vw,7rem)] leading-[0.9] font-bold tracking-[-0.04em] text-sand select-none"
          >
            {profile.name}
          </p>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-reed pt-5 font-mono text-xs text-mist sm:flex-row sm:items-center">
          <p>
            ©{year} {profile.name}
          </p>
          <p>Built with Next.js and TypeScript</p>
        </div>
      </div>
    </footer>
  );
}
