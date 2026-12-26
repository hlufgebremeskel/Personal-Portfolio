import { z } from "zod";

export const CONTACT_MIN_FILL_MS = 3_000;
export const CONTACT_MAX_FUTURE_SKEW_MS = 60_000;

export const contactFieldsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name (at least 2 characters).")
    .max(80, "Keep your name under 80 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .max(254, "Email address is too long.")
    .refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
      message: "Enter a valid email address.",
    }),
  message: z
    .string()
    .trim()
    .min(10, "Write a message of at least 10 characters.")
    .max(2000, "Keep your message under 2000 characters."),
});

export const contactSubmissionSchema = contactFieldsSchema.extend({
  website: z.string().max(200).optional(),
  startedAt: z.number().finite().positive(),
  turnstileToken: z.string().max(4096).optional(),
});

export type ContactField = keyof z.infer<typeof contactFieldsSchema>;
export type ContactFields = z.infer<typeof contactFieldsSchema>;
export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;
export type ContactErrors = Partial<Record<ContactField, string>>;
