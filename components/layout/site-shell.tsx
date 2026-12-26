import type { ReactNode } from "react";
import { CrosshairGrid } from "@/components/layout/crosshair-grid";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { profile, projects, skills, socials } from "@/data";

interface SiteShellProps {
  children: ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col bg-ink text-sand">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 print:hidden"
      >
        <CrosshairGrid variant="page" />
      </div>
      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader
          name={profile.name}
          monogram={profile.monogram}
          status={profile.status}
          projectCount={projects.length}
          skillGroupCount={skills.groups.length}
        />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter profile={profile} socials={socials} />
      </div>
    </div>
  );
}
