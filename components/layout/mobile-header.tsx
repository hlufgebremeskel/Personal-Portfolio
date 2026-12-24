"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import type { NavSection } from "@/data";
import { SectionNav } from "./section-nav";
import { ThemeToggle } from "./theme-toggle";

interface MobileHeaderProps {
  name: string;
  sections: ReadonlyArray<NavSection>;
  activeId: string;
}

export function MobileHeader({ name, sections, activeId }: MobileHeaderProps) {
  const [open, setOpen] = useState(false);
  const activeSection = sections.find((section) => section.id === activeId);

  return (
    <div className="sticky top-0 z-30 border-b border-reed bg-ink lg:hidden">
      <div className="mx-auto flex max-w-[680px] items-center justify-between gap-4 px-5 py-2.5 sm:px-8">
        <span className="truncate font-sans text-[0.9375rem] font-medium text-sand">
          {activeSection ? activeSection.label : name}
        </span>
        <Button
          variant="secondary"
          size="icon"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>

      <Sheet open={open} onOpenChange={setOpen} title={name}>
        <div className="flex flex-1 flex-col justify-between gap-8">
          <SectionNav
            sections={sections}
            activeId={activeId}
            ariaLabel="Mobile section navigation"
            onNavigate={() => setOpen(false)}
          />
          <div className="border-t border-reed pt-5">
            <ThemeToggle />
          </div>
        </div>
      </Sheet>
    </div>
  );
}
