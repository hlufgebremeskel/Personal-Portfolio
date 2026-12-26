import type { Metadata } from "next";
import { CopyEmailButton } from "@/components/contact/copy-email-button";
import { SiteShell } from "@/components/layout/site-shell";
import { SocialLinks } from "@/components/layout/social-links";
import { StatusIndicator } from "@/components/layout/status-indicator";
import { ContactSection } from "@/components/sections/contact";
import { profile, socials } from "@/data";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description: `Get in touch with ${profile.name} regarding internships, projects, or master's opportunities.`,
  pathname: "/contact",
});

export default function ContactPage() {
  return (
    <SiteShell>
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-14 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16 lg:pt-20 lg:pb-24">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs text-mist">Contact</span>
            <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-sand uppercase">
              Let&apos;s <span className="text-tone-muted">talk.</span>
            </h1>
            <p className="max-w-[46ch] font-sans text-[1.0625rem] leading-[1.7] text-mist">
              {profile.contactIntro}
            </p>
          </div>

          <div className="flex flex-col gap-4 border-t border-reed pt-8">
            <span className="font-mono text-xs text-mist">Direct email</span>
            <a
              href={`mailto:${profile.email}`}
              className="w-fit font-display text-[clamp(1.125rem,2.4vw,1.625rem)] leading-snug font-semibold [overflow-wrap:anywhere] text-sand underline decoration-reed-strong underline-offset-4 transition-colors hover:decoration-aqua"
            >
              {profile.email}
            </a>
            <div>
              <CopyEmailButton email={profile.email} />
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-reed pt-8">
            <span className="font-mono text-xs text-mist">Profiles</span>
            <SocialLinks socials={socials} />
          </div>

          <div className="border-t border-reed pt-6">
            <StatusIndicator status={profile.status} />
          </div>
        </div>

        <div className="rounded-card border border-reed bg-pool p-6 sm:p-8">
          <ContactSection intro={profile.contactIntro} email={profile.email} compact />
        </div>
      </div>
    </SiteShell>
  );
}
