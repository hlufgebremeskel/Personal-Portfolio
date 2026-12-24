"use client";

import { useMemo, type ReactNode } from "react";
import type { NavSection } from "@/data";
import { MobileHeader } from "./mobile-header";
import { SectionNav } from "./section-nav";
import { useActiveSection } from "./use-active-section";

interface HomeShellProps {
  name: string;
  sections: ReadonlyArray<NavSection>;
  identity: ReactNode;
  meta: ReactNode;
  children: ReactNode;
}

export function HomeShell({
  name,
  sections,
  identity,
  meta,
  children,
}: HomeShellProps) {
  const sectionIds = useMemo(() => sections.map((section) => section.id), [sections]);
  const activeId = useActiveSection(sectionIds);

  return (
    <div className="mx-auto w-full max-w-[1200px] lg:flex lg:items-start lg:justify-between lg:gap-10 lg:px-8 xl:gap-16 xl:px-10">
      <header className="px-5 pt-10 pb-8 sm:px-8 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-[40%] lg:max-w-[480px] lg:shrink-0 lg:flex-col lg:justify-between lg:overflow-y-auto lg:px-0 lg:py-16">
        <div className="flex flex-col gap-8">
          {identity}
          <SectionNav
            sections={sections}
            activeId={activeId}
            className="hidden lg:block"
          />
        </div>
        <div className="mt-8 flex flex-col gap-5 lg:mt-10">{meta}</div>
      </header>

      <div className="min-w-0 flex-1 lg:max-w-[680px]">
        <MobileHeader name={name} sections={sections} activeId={activeId} />
        <main
          id="main-content"
          className="flex flex-col gap-20 px-5 pt-10 pb-16 sm:px-8 lg:gap-24 lg:px-0 lg:py-16"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
