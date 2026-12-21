import type { ContactErrors, ContactMessage } from "@/lib/contact";

export type ContactResult = { ok: true } | { ok: false; message: string; errors?: ContactErrors };

const FALLBACK = "Your message was not sent. Please try again, or email me directly.";

/** Sends a message to the contact API. Never throws; failures come back as a result. */
export async function sendContactMessage(payload: ContactMessage): Promise<ContactResult> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (response.ok) return { ok: true };
    const body: { message?: string; errors?: ContactErrors } = await response.json().catch(() => ({}));
    return { ok: false, message: body.message ?? FALLBACK, errors: body.errors };
  } catch {
    return { ok: false, message: FALLBACK };
  }
}
