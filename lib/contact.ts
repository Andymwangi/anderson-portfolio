import { z } from "zod";
import { BUDGET_OPTIONS, SERVICE_OPTIONS, TIMELINE_OPTIONS } from "@/lib/contact-form";

const singleLine = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters.`)
    .refine((value) => !/[\r\n]/.test(value), "Use a single line.");

const person = {
  name: singleLine(100).refine((value) => value.length > 0, "Enter your name."),
  email: singleLine(254).pipe(z.email("Enter an email address like name@company.com.")),
  message: z
    .string()
    .trim()
    .min(10, "Add a sentence or two about what you need.")
    .max(5000, "Keep this under 5,000 characters."),
  /** Hidden from people. Only bots fill it in. */
  website: z.string().max(500).optional(),
};

const role = z.object({ ...person, kind: z.literal("role") });

const project = z.object({
  ...person,
  kind: z.literal("project"),
  service: z.enum(SERVICE_OPTIONS, "Choose a service."),
  budget: z.enum(
    BUDGET_OPTIONS.map((option) => option.value),
    "Choose a budget.",
  ),
  timeline: z.enum(TIMELINE_OPTIONS, "Choose when to talk."),
});

/** Forms opened before roles were added send no kind, and they only asked about projects. */
const withKind = (body: unknown) =>
  typeof body === "object" && body !== null && !("kind" in body) ? { ...body, kind: "project" } : body;

/** Shared by the form and the API route, so both apply the same rules. */
export const contactSchema = z.preprocess(withKind, z.discriminatedUnion("kind", [role, project]));

export type ContactKind = z.infer<typeof contactSchema>["kind"];

export const CONTACT_FIELDS = ["name", "email", "service", "budget", "timeline", "message"] as const;
export type ContactField = (typeof CONTACT_FIELDS)[number];
/** What the form holds while someone is still filling it in. The API decides if it is valid. */
export type ContactDraft = Record<ContactField, string> & { kind: ContactKind; website?: string };
export type ContactErrors = Partial<Record<ContactField, string>>;

/** The first problem with each field. */
export function contactErrors(error: z.ZodError): ContactErrors {
  const errors: ContactErrors = {};
  for (const issue of error.issues) {
    const field = CONTACT_FIELDS.find((name) => name === issue.path[0]);
    if (field) errors[field] ??= issue.message;
  }
  return errors;
}
