"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
      message: "Enter a valid email address.",
    }),
  message: z
    .string()
    .trim()
    .min(10, "Write a short message of at least 10 characters."),
});

type ContactField = "name" | "email" | "message";
type ContactErrors = Partial<Record<ContactField, string>>;

interface ContactSectionProps {
  intro: string;
  email: string;
}

export function ContactSection({ intro, email }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  function clearFieldError(field: ContactField) {
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }
      const next = { ...current };
      delete next[field];
      return next;
    });
    if (statusMessage) {
      setStatusMessage(null);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = contactSchema.safeParse({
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
      setStatusMessage(null);
      return;
    }

    setErrors({});
    setStatusMessage(
      "This form is not connected yet. Please send your message directly using the email link above.",
    );
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 lg:scroll-mt-12"
    >
      <h2
        id="contact-heading"
        className="mb-6 font-sans text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.015em] text-sand"
      >
        Contact
      </h2>

      <p className="max-w-[65ch] font-serif text-[1.125rem] leading-[1.65] text-sand">
        {intro}
      </p>

      <div className="mt-5">
        <a
          href={`mailto:${email}`}
          className="inline-block font-sans text-[clamp(1.125rem,2.6vw,1.625rem)] leading-snug font-semibold [overflow-wrap:anywhere] text-aqua underline decoration-reed underline-offset-4 transition-colors hover:decoration-aqua motion-reduce:transition-none"
        >
          {email}
        </a>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-10 flex flex-col gap-5 border-t border-reed pt-8"
      >
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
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
          <Button type="submit">Send message</Button>
        </div>

        {statusMessage ? (
          <p
            role="status"
            aria-live="polite"
            className="max-w-[65ch] font-sans text-[0.9375rem] leading-relaxed text-mist"
          >
            {statusMessage}
          </p>
        ) : null}
      </form>
    </section>
  );
}
