import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        "min-h-32 w-full resize-y rounded-control border border-reed bg-pool px-3.5 py-2.5 font-sans text-[0.9375rem] leading-normal text-sand transition-colors placeholder:text-mist focus-visible:border-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua aria-[invalid=true]:border-ochre motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}
