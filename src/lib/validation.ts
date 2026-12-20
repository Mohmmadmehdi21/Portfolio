import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a subject.")
    .max(140, "Subject must be 140 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(12, "Please enter your message (at least 12 characters).")
    .max(3000, "Message must be 3000 characters or fewer."),
  /** Honeypot field — bots often fill hidden inputs */
  website: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
  /** Timestamp set when form mounts — protects against instant bot posts */
  formStartedAt: z.number().optional(),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
