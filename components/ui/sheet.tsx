"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Accessible slide-over sheet built on the native <dialog> element so Escape,
 * focus containment, top-layer stacking, and focus restoration work natively.
 */
export function Sheet({ open, onOpenChange, title, children, className }: SheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }

    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) {
      onOpenChange(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => onOpenChange(false)}
      onClick={handleBackdropClick}
      className={cn(
        "m-0 ml-auto h-dvh max-h-dvh w-[min(86vw,320px)] max-w-none overflow-y-auto border-l border-reed bg-ink p-0 text-sand",
        className,
      )}
    >
      <div className="flex min-h-full flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-reed px-5 py-4">
          <h2 id={titleId} className="font-sans text-base font-semibold text-sand">
            {title}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close navigation menu"
            onClick={() => onOpenChange(false)}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
        <div className="flex flex-1 flex-col p-5">{children}</div>
      </div>
    </dialog>
  );
}
