"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsMounted();

  const isDark = mounted ? resolvedTheme !== "light" : true;
  const nextTheme = isDark ? "light" : "dark";
  const label = mounted
    ? isDark
      ? "Switch to light theme"
      : "Switch to dark theme"
    : "Toggle colour theme";
  const text = mounted ? (isDark ? "Light theme" : "Dark theme") : "Theme";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={label}
      className="inline-flex items-center gap-2 rounded-control border border-reed bg-pool px-3 py-2 font-sans text-[0.9375rem] leading-none text-sand transition-colors hover:border-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
        )
      ) : (
        <span className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span>{text}</span>
    </button>
  );
}
