import type { LabelHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      className={cn(
        "inline-block font-sans text-[0.9375rem] leading-snug font-medium text-sand",
        className,
      )}
      {...props}
    />
  );
}
