interface CrosshairGridProps {
  variant?: "page" | "hero";
  className?: string;
}

/**
 * Uniform 120x120 architectural square grid rendered via GPU-friendly CSS gradients.
 */
export function CrosshairGrid({ variant = "page", className }: CrosshairGridProps) {
  const lineColor = variant === "hero" ? "var(--hero-line)" : "var(--grid-line)";

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        width: "100%",
        height: "100%",
        backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
        backgroundSize: "120px 120px",
        backgroundPosition: "0 0",
      }}
    />
  );
}
