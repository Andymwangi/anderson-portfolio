import { sendContactEnquiry, type ContactResult } from "@/lib/api/contact";
import { CONTACT_FIELDS, type ContactDraft } from "@/lib/contact";

const KEY = "saved-enquiry";

/** Keeps an enquiry on this device. Returns false when the browser does not allow storage. */
export function saveEnquiry(draft: ContactDraft): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}

export function readSavedEnquiry(): ContactDraft | null {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (typeof value !== "object" || value === null) return null;
    const saved = value as Record<string, unknown>;
    if (!CONTACT_FIELDS.every((field) => typeof saved[field] === "string")) return null;
    // Messages saved before roles were added have no kind.
    return { ...(saved as ContactDraft), kind: saved.kind === "role" ? "role" : "project" };
  } catch {
    return null;
  }
}

export function clearSavedEnquiry() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Storage is blocked, so nothing was saved.
  }
}

/**
 * Sends the saved enquiry, if there is one. The lock stops two open tabs from sending it twice.
 * It stays saved only when the connection drops again; any other failure goes back to the form.
 */
export async function sendSavedEnquiry(): Promise<{ draft: ContactDraft; result: ContactResult } | null> {
  const send = async () => {
    const draft = readSavedEnquiry();
    if (!draft) return null;
    const result = await sendContactEnquiry(draft);
    if (result.ok || !result.offline) clearSavedEnquiry();
    return { draft, result };
  };
  return navigator.locks ? navigator.locks.request(KEY, send) : send();
}
