import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email.")
    .max(255, "Email is too long.")
    .email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(1, "Please add a subject.")
    .max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a few more words (at least 10 characters).")
    .max(2000, "Message is too long (2,000 characters at most)."),
});

// "trap" is a hidden field that a person leaves empty; bots tend to fill it.
export const contactRequestSchema = contactSchema.extend({
  trap: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
