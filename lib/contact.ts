import { z } from "zod";

const singleLine = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters.`)
    .refine((value) => !/[\r\n]/.test(value), "Use a single line.");

/** Shared by the form and the API route, so both apply the same rules. */
export const contactSchema = z.object({
  name: singleLine(100).refine((value) => value.length > 0, "Enter your name."),
  email: singleLine(254).pipe(z.email("Enter an email address like name@company.com.")),
  message: z
    .string()
    .trim()
    .min(10, "Add a sentence or two about what you need.")
    .max(5000, "Keep this under 5,000 characters."),
  /** Hidden from people. Only bots fill it in. */
  website: z.string().max(500).optional(),
});

export type ContactMessage = z.infer<typeof contactSchema>;
export type ContactField = "name" | "email" | "message";
export type ContactErrors = Partial<Record<ContactField, string>>;

/** The first problem with each field. */
export function contactErrors(error: z.ZodError): ContactErrors {
  const errors: ContactErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (field === "name" || field === "email" || field === "message") errors[field] ??= issue.message;
  }
  return errors;
}
