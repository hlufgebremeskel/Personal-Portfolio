import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "default" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-aqua bg-aqua text-accent-ink hover:opacity-90 disabled:opacity-60",
  secondary:
    "border border-reed bg-pool text-sand hover:border-reed-strong hover:bg-elevated disabled:opacity-60",
  ghost:
    "border border-transparent bg-transparent text-sand hover:border-reed hover:bg-pool disabled:opacity-60",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "px-4 py-2.5 text-[0.9375rem]",
  icon: "h-10 w-10 p-0",
};

export function Button({
  variant = "primary",
  size = "default",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-control font-sans leading-none font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua motion-reduce:transition-none",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
