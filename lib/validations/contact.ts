import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter at least 2 characters."),
  email: z.email("Please enter a valid email address."),
  phone: z
    .string()
    .max(30, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  visitDate: z.iso.date("Please select a valid date."),
  partySize: z
    .number({
      error: "Party size is required.",
    })
    .int("Party size must be a whole number.")
    .min(1, "Minimum party size is 1.")
    .max(20, "Maximum party size is 20."),
  message: z.string().max(1500, "Message is too long.").optional().or(z.literal("")),
});

export const contactSubmissionSchema = contactSchema.extend({
  turnstileToken: z.string().min(1, "Captcha verification is required."),
});

export type ContactFormData = z.infer<typeof contactSchema>;
export type ContactSubmissionData = z.infer<typeof contactSubmissionSchema>;
