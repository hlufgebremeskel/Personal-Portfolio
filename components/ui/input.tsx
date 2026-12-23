import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "w-full rounded-control border border-reed bg-pool px-3.5 py-2.5 font-sans text-[0.9375rem] leading-normal text-sand transition-colors placeholder:text-mist focus-visible:border-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua aria-[invalid=true]:border-ochre motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}
