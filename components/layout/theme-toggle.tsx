"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

interface ThemeToggleProps {
  compact?: boolean;
  onHero?: boolean;
  className?: string;
}

export function ThemeToggle({
  compact = false,
  onHero = false,
  className,
}: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsMounted();

  const isDark = mounted ? resolvedTheme !== "light" : true;
  const nextTheme = isDark ? "light" : "dark";
  const label = mounted
    ? isDark
      ? "Switch to orange theme"
      : "Switch to black theme"
    : "Toggle colour theme";
  const text = mounted ? (isDark ? "Orange" : "Black") : "Theme";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex items-center justify-center rounded-control border font-mono text-xs leading-none font-medium tracking-[0.04em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none",
        onHero
          ? "border-header-line bg-transparent text-header-fg hover:border-header-fg focus-visible:outline-header-fg"
          : "border-reed bg-pool text-mist hover:border-reed-strong hover:text-sand focus-visible:outline-aqua",
        compact ? "h-9 w-9 p-0" : "gap-2 px-3 py-2",
        className,
      )}
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
        )
      ) : (
        <span className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {compact ? null : <span>{text}</span>}
    </button>
  );
}
