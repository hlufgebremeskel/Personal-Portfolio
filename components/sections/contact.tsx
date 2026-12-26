"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  contactFieldsSchema,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact";

type SubmitState = "idle" | "sending" | "success" | "error";

interface ContactSectionProps {
  intro: string;
  email: string;
  compact?: boolean;
}

interface ContactApiResponse {
  ok?: boolean;
  message?: string;
  error?: string;
  errors?: ContactErrors;
}

export function ContactSection({ intro, email, compact = false }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  function clearFieldError(field: ContactField) {
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }
      const next = { ...current };
      delete next[field];
      return next;
    });

    if (submitState === "error" || submitState === "success") {
      setSubmitState("idle");
      setStatusMessage("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitState === "sending") {
      return;
    }

    const result = contactFieldsSchema.safeParse({
      name,
      email: senderEmail,
      message,
    });

    if (!result.success) {
      const nextErrors: ContactErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (field === "name" || field === "email" || field === "message") {
          nextErrors[field] ??= issue.message;
        }
      }
      setErrors(nextErrors);
      setSubmitState("error");
      setStatusMessage("Check the highlighted fields and try again.");
      return;
    }

    setErrors({});
    setSubmitState("sending");
    setStatusMessage("Sending your message.");

    const startedAt = startedAtRef.current || Date.now();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: result.data.name,
          email: result.data.email,
          message: result.data.message,
          website,
          startedAt,
        }),
      });

      let payload: ContactApiResponse = {};
      try {
        payload = (await response.json()) as ContactApiResponse;
      } catch {
        payload = {};
      }

      if (!response.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setSubmitState("error");
        setStatusMessage(
          payload.error ??
            "Could not send your message. Try again shortly or use the email link above.",
        );
        return;
      }

      setName("");
      setSenderEmail("");
      setMessage("");
      setWebsite("");
      setErrors({});
      startedAtRef.current = Date.now();
      setSubmitState("success");
      setStatusMessage(payload.message ?? "Message sent. Thank you for reaching out.");
    } catch {
      setSubmitState("error");
      setStatusMessage(
        "A network error stopped your message from sending. Check your connection and try again, or use the email link above.",
      );
    }
  }

  const isSending = submitState === "sending";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 lg:scroll-mt-12"
    >
      {compact ? (
        <h2
          id="contact-heading"
          className="mb-2 font-display text-xl font-semibold tracking-[-0.02em] text-sand"
        >
          Send a message
        </h2>
      ) : (
        <>
          <h2
            id="contact-heading"
            className="mb-6 font-display text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.015em] text-sand"
          >
            Contact
          </h2>

          <p className="max-w-[65ch] font-sans text-[1.0625rem] leading-[1.65] text-mist">
            {intro}
          </p>

          <div className="mt-5">
            <a
              href={`mailto:${email}`}
              className="inline-block font-display text-[clamp(1.125rem,2.6vw,1.625rem)] leading-snug font-semibold [overflow-wrap:anywhere] text-sand underline decoration-reed-strong underline-offset-4 transition-colors hover:decoration-aqua motion-reduce:transition-none"
            >
              {email}
            </a>
          </div>
        </>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isSending}
        className={
          compact
            ? "relative mt-6 flex flex-col gap-5"
            : "relative mt-10 flex flex-col gap-5 border-t border-reed pt-8"
        }
      >
        {/* Honeypot field: kept out of keyboard tab order and assistive tech. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            disabled={isSending}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              clearFieldError("name");
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="font-sans text-[0.9375rem] leading-snug text-ochre"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            disabled={isSending}
            value={senderEmail}
            onChange={(event) => {
              setSenderEmail(event.target.value);
              clearFieldError("email");
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="font-sans text-[0.9375rem] leading-snug text-ochre"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-message">Message</Label>
          <Textarea
            id="contact-message"
            name="message"
            disabled={isSending}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              clearFieldError("message");
            }}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
          />
          {errors.message ? (
            <p
              id="contact-message-error"
              role="alert"
              className="font-sans text-[0.9375rem] leading-snug text-ochre"
            >
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <Button type="submit" disabled={isSending}>
            {isSending ? "Sending..." : "Send message"}
          </Button>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {statusMessage ? (
            <p
              role={submitState === "error" ? "alert" : "status"}
              className={
                submitState === "error"
                  ? "max-w-[65ch] font-sans text-[0.9375rem] leading-relaxed text-ochre"
                  : submitState === "success"
                    ? "max-w-[65ch] font-sans text-[0.9375rem] leading-relaxed text-aqua"
                    : "max-w-[65ch] font-sans text-[0.9375rem] leading-relaxed text-mist"
              }
            >
              {statusMessage}
            </p>
          ) : null}
        </div>
      </form>
    </section>
  );
}
