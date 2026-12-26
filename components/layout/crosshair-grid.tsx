import { useId } from "react";

interface CrosshairGridProps {
  variant?: "page" | "hero";
  className?: string;
}

/**
 * Uniform 120x120 architectural square grid.
 */
export function CrosshairGrid({ variant = "page", className }: CrosshairGridProps) {
  const patternId = useId().replace(/:/g, "");
  const lineColor = variant === "hero" ? "var(--hero-line)" : "var(--grid-line)";

  return (
    <svg
      aria-hidden="true"
      className={className}
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id={patternId} width="120" height="120" patternUnits="userSpaceOnUse">
          <path
            d="M 120 0 L 0 0 0 120"
            fill="none"
            stroke={lineColor}
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
