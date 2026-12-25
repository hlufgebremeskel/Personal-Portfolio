import Image from "next/image";
import { cn, resolveOptional, type MaybeTodo } from "@/lib/utils";

interface ProjectCoverProps {
  title: string;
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

export function ProjectCover({
  title,
  coverImage,
  sizes = "(max-width: 639px) 100vw, 192px",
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
        "flex aspect-[16/10] w-full items-center justify-center rounded-media border border-reed bg-pool select-none",
        className,
      )}
    >
      <span className="font-sans text-2xl font-semibold tracking-[-0.02em] text-mist">
        {getInitials(title)}
      </span>
    </div>
  );
}
