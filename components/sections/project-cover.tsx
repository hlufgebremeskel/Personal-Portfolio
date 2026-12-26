import Image from "next/image";
import { cn, resolveOptional, type MaybeTodo } from "@/lib/utils";

interface ProjectCoverProps {
  title: string;
  slug?: string;
  index?: number;
  coverImage?: MaybeTodo<string>;
  sizes?: string;
  className?: string;
}

function getInitials(title: string): string {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    const first = words[0]?.[0] ?? "";
    const second = words[1]?.[0] ?? "";
    return `${first}${second}`.toUpperCase();
  }
  return title.trim().slice(0, 2).toUpperCase();
}

function GeometricMotif({ slug }: { slug: string }) {
  switch (slug) {
    case "freminatos-website":
      return (
        <svg
          viewBox="0 0 320 200"
          className="h-full w-full text-reed-strong"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 140H320M0 100H320M0 60H320"
            stroke="currentColor"
            strokeOpacity="0.4"
          />
          <path
            d="M80 0V200M160 0V200M240 0V200"
            stroke="currentColor"
            strokeOpacity="0.4"
          />
          <rect
            x="80"
            y="60"
            width="80"
            height="80"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <rect
            x="160"
            y="60"
            width="80"
            height="40"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <circle cx="200" cy="120" r="20" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case "blog-platform":
      return (
        <svg
          viewBox="0 0 320 200"
          className="h-full w-full text-reed-strong"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="44"
            y="42"
            width="132"
            height="12"
            fill="currentColor"
            fillOpacity="0.28"
          />
          <line
            x1="44"
            y1="74"
            x2="276"
            y2="74"
            stroke="currentColor"
            strokeOpacity="0.65"
          />
          <line
            x1="44"
            y1="94"
            x2="248"
            y2="94"
            stroke="currentColor"
            strokeOpacity="0.45"
          />
          <line
            x1="44"
            y1="114"
            x2="262"
            y2="114"
            stroke="currentColor"
            strokeOpacity="0.45"
          />
          <line
            x1="44"
            y1="142"
            x2="180"
            y2="142"
            stroke="currentColor"
            strokeOpacity="0.65"
          />
          <rect
            x="216"
            y="130"
            width="60"
            height="32"
            stroke="currentColor"
            strokeWidth="1.25"
          />
        </svg>
      );
    case "taskflow":
      return (
        <svg
          viewBox="0 0 320 200"
          className="h-full w-full text-reed-strong"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="34"
            y="40"
            width="76"
            height="120"
            rx="4"
            stroke="currentColor"
            strokeOpacity="0.55"
          />
          <rect
            x="122"
            y="40"
            width="76"
            height="120"
            rx="4"
            stroke="currentColor"
            strokeOpacity="0.55"
          />
          <rect
            x="210"
            y="40"
            width="76"
            height="120"
            rx="4"
            stroke="currentColor"
            strokeOpacity="0.55"
          />
          <rect
            x="44"
            y="54"
            width="56"
            height="22"
            rx="2"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <rect
            x="44"
            y="84"
            width="56"
            height="22"
            rx="2"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <rect
            x="132"
            y="54"
            width="56"
            height="36"
            rx="2"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <rect
            x="220"
            y="54"
            width="56"
            height="18"
            rx="2"
            fill="currentColor"
            fillOpacity="0.3"
          />
          <rect
            x="220"
            y="80"
            width="56"
            height="18"
            rx="2"
            fill="currentColor"
            fillOpacity="0.16"
          />
        </svg>
      );
    case "hotel-booking-system":
      return (
        <svg
          viewBox="0 0 320 200"
          className="h-full w-full text-reed-strong"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="160" cy="100" r="68" stroke="currentColor" strokeOpacity="0.3" />
          <rect
            x="92"
            y="52"
            width="136"
            height="96"
            stroke="currentColor"
            strokeOpacity="0.55"
          />
          <path
            d="M92 80H228M126 52V148M160 52V148M194 52V148"
            stroke="currentColor"
            strokeOpacity="0.35"
          />
          <rect
            x="126"
            y="80"
            width="68"
            height="34"
            fill="currentColor"
            fillOpacity="0.22"
          />
        </svg>
      );
    case "expense-tracker":
      return (
        <svg
          viewBox="0 0 320 200"
          className="h-full w-full text-reed-strong"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="40"
            y1="156"
            x2="280"
            y2="156"
            stroke="currentColor"
            strokeOpacity="0.6"
          />
          <rect
            x="54"
            y="108"
            width="24"
            height="48"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <rect
            x="96"
            y="82"
            width="24"
            height="74"
            fill="currentColor"
            fillOpacity="0.3"
          />
          <rect
            x="138"
            y="120"
            width="24"
            height="36"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <rect
            x="180"
            y="60"
            width="24"
            height="96"
            fill="currentColor"
            fillOpacity="0.36"
          />
          <rect
            x="222"
            y="92"
            width="24"
            height="64"
            fill="currentColor"
            fillOpacity="0.24"
          />
        </svg>
      );
    case "github-user-finder":
      return (
        <svg
          viewBox="0 0 320 200"
          className="h-full w-full text-reed-strong"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="150" cy="94" r="46" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="150" cy="94" r="24" stroke="currentColor" strokeOpacity="0.4" />
          <line
            x1="183"
            y1="127"
            x2="218"
            y2="162"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "notespace":
      return (
        <svg
          viewBox="0 0 320 200"
          className="h-full w-full text-reed-strong"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="64"
            y="34"
            width="192"
            height="132"
            stroke="currentColor"
            strokeOpacity="0.55"
          />
          <line
            x1="120"
            y1="34"
            x2="120"
            y2="166"
            stroke="currentColor"
            strokeOpacity="0.4"
          />
          <line
            x1="142"
            y1="68"
            x2="232"
            y2="68"
            stroke="currentColor"
            strokeOpacity="0.65"
          />
          <line
            x1="142"
            y1="90"
            x2="220"
            y2="90"
            stroke="currentColor"
            strokeOpacity="0.4"
          />
          <line
            x1="142"
            y1="112"
            x2="236"
            y2="112"
            stroke="currentColor"
            strokeOpacity="0.4"
          />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 320 200"
          className="h-full w-full text-reed-strong"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="160" cy="100" r="64" stroke="currentColor" strokeOpacity="0.35" />
          <circle cx="160" cy="100" r="42" stroke="currentColor" strokeOpacity="0.5" />
          <path
            d="M40 132Q100 84 160 116T280 92"
            stroke="currentColor"
            strokeWidth="1.25"
          />
        </svg>
      );
  }
}

export function ProjectCover({
  title,
  slug = "",
  index,
  coverImage,
  sizes = "(max-width: 767px) 100vw, 560px",
  className,
}: ProjectCoverProps) {
  const resolvedImage = resolveOptional(coverImage);

  if (resolvedImage) {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden rounded-media border border-reed bg-pool",
          className,
        )}
      >
        <Image
          src={resolvedImage}
          alt={title}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-media border border-reed bg-pool select-none",
        className,
      )}
    >
      <div className="absolute inset-0">
        <GeometricMotif slug={slug} />
      </div>
      <div className="relative flex flex-col items-center gap-1 rounded-control border border-reed bg-ink px-4 py-2">
        <span className="font-display text-lg font-semibold tracking-[-0.02em] text-sand">
          {getInitials(title)}
        </span>
      </div>
      <span
        aria-hidden="true"
        className="absolute right-3.5 bottom-3.5 h-2 w-2 rounded-full bg-aqua"
      />
      {typeof index === "number" ? (
        <span className="absolute top-3.5 left-4 font-mono text-xs text-mist">
          {String(index + 1).padStart(2, "0")}
        </span>
      ) : null}
    </div>
  );
}
