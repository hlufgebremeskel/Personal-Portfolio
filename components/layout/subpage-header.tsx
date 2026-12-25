import Link from "next/link";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";

type SubpageRoute = "projects" | "resume";

interface SubpageHeaderProps {
  name: string;
  monogram: string;
  active: SubpageRoute;
}

export function SubpageHeader({ name, monogram, active }: SubpageHeaderProps) {
  const links: Array<{ href: string; label: string; key: "home" | SubpageRoute }> = [
    { href: "/", label: "Home", key: "home" },
    { href: "/projects", label: "Projects", key: "projects" },
    { href: "/resume", label: "Resume", key: "resume" },
  ];

  return (
    <header className="border-b border-reed bg-ink print:hidden">
      <div className="mx-auto flex w-full max-w-[960px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-3 rounded-control font-sans text-[0.9375rem] font-semibold text-sand transition-colors hover:text-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-reed bg-pool text-sm font-semibold tracking-[-0.02em] text-sand"
          >
            {monogram}
          </span>
          <span className="hidden sm:inline">{name}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <nav aria-label="Primary navigation">
            <ul className="m-0 flex list-none items-center gap-4 p-0 sm:gap-5">
              {links.map((link) => {
                const isActive = link.key === active;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "inline-block rounded-control py-1 font-sans text-[0.9375rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none",
                        isActive
                          ? "font-medium text-sand underline decoration-aqua underline-offset-4"
                          : "text-mist hover:text-sand",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
