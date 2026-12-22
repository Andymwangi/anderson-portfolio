import type { ContactDraft, ContactErrors } from "@/lib/contact";

/** `offline` means the browser had no connection, so the enquiry can be kept and sent later. */
export type ContactResult =
  | { ok: true }
  | { ok: false; offline: boolean; message: string; errors?: ContactErrors };

const FALLBACK = "Your message was not sent. Please try again, or email me directly.";

/** Sends an enquiry to the contact API. Never throws; failures come back as a result. */
export async function sendContactEnquiry(payload: ContactDraft): Promise<ContactResult> {
  let response: Response;
  try {
    response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    return { ok: false, offline: !navigator.onLine, message: FALLBACK };
  }
  if (response.ok) return { ok: true };
  const body: { message?: string; errors?: ContactErrors } = await response.json().catch(() => ({}));
  return { ok: false, offline: false, message: body.message ?? FALLBACK, errors: body.errors };
}
