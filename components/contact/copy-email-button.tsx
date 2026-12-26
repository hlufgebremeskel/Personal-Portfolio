"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Button
      variant="secondary"
      onClick={handleCopy}
      aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
    >
      {copied ? (
        <Check className="h-4 w-4 shrink-0 text-status" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <span>{copied ? "Copied" : "Copy email"}</span>
    </Button>
  );
}
