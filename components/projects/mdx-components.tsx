import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export const mdxComponents = {
  h2: ({ className, ...props }: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className={cn(
        "mt-10 mb-4 font-sans text-[1.5rem] leading-[1.25] font-semibold tracking-[-0.015em] text-sand",
        className,
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className={cn(
        "mt-8 mb-3 font-sans text-[1.1875rem] leading-snug font-semibold text-sand",
        className,
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p
      className={cn(
        "my-4 max-w-[65ch] font-serif text-[1.125rem] leading-[1.65] text-sand",
        className,
      )}
      {...props}
    />
  ),
  ul: ({ className, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className={cn(
        "my-4 flex max-w-[65ch] list-disc flex-col gap-2 pl-5 font-serif text-[1.0625rem] leading-relaxed text-sand marker:text-aqua",
        className,
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className={cn(
        "my-4 flex max-w-[65ch] list-decimal flex-col gap-2 pl-5 font-serif text-[1.0625rem] leading-relaxed text-sand marker:text-aqua",
        className,
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }: ComponentPropsWithoutRef<"li">) => (
    <li className={cn("pl-1", className)} {...props} />
  ),
  a: ({ className, href, ...props }: ComponentPropsWithoutRef<"a">) => {
    const isExternal = typeof href === "string" && /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer noopener" : undefined}
        className={cn(
          "text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua motion-reduce:transition-none",
          className,
        )}
        {...props}
      />
    );
  },
  blockquote: ({ className, ...props }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className={cn(
        "my-6 max-w-[65ch] border-l-2 border-aqua pl-5 font-serif text-[1.0625rem] leading-relaxed text-mist",
        className,
      )}
      {...props}
    />
  ),
  hr: ({ className, ...props }: ComponentPropsWithoutRef<"hr">) => (
    <hr className={cn("my-8 border-t border-reed", className)} {...props} />
  ),
  pre: ({ className, ...props }: ComponentPropsWithoutRef<"pre">) => (
    <pre
      className={cn(
        "my-6 max-w-full overflow-x-auto rounded-control border border-reed bg-pool p-4 font-mono text-[0.875rem] leading-relaxed text-sand [&_code]:rounded-none [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit",
        className,
      )}
      {...props}
    />
  ),
  code: ({ className, ...props }: ComponentPropsWithoutRef<"code">) => (
    <code
      className={cn(
        "rounded-control border border-reed bg-pool px-1.5 py-0.5 font-mono text-[0.875rem] text-aqua",
        className,
      )}
      {...props}
    />
  ),
};
