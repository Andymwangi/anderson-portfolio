import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { ContactDraft } from "@/lib/contact";
import { readSavedEnquiry, saveEnquiry, sendSavedEnquiry } from "./saved-enquiry";

const draft: ContactDraft = { kind: "project", name: "Jane", email: "jane@example.com", service: "Other", budget: "discuss", timeline: "Within 30 days", message: "Hello from the field." };
const store = new Map<string, string>();
const respond = (status: number, body: object = {}) => vi.fn(async () => new Response(JSON.stringify(body), { status }));

/** Runs callbacks for the same lock one after another, as the browser does. */
function createLocks() {
  let last: Promise<unknown> = Promise.resolve();
  return { request: (_: string, run: () => Promise<unknown>) => (last = last.then(run)) };
}

beforeEach(() => {
  store.clear();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
    removeItem: (key: string) => store.delete(key),
  });
  vi.stubGlobal("navigator", { onLine: true, locks: createLocks() });
});

afterEach(() => vi.unstubAllGlobals());

it("reads a message saved before roles were added as a project", () => {
  const { kind, ...older } = draft;
  store.set("saved-enquiry", JSON.stringify(older));
  expect(readSavedEnquiry()).toEqual({ ...older, kind });
});

it("keeps a role message as a role", () => {
  const role: ContactDraft = { ...draft, kind: "role", service: "", budget: "", timeline: "" };
  saveEnquiry(role);
  expect(readSavedEnquiry()).toEqual(role);
});

it("does nothing when no message is waiting", async () => {
  const fetch = respond(200);
  vi.stubGlobal("fetch", fetch);
  expect(await sendSavedEnquiry()).toBeNull();
  expect(fetch).not.toHaveBeenCalled();
});

it("sends once when two tabs notice the signal together", async () => {
  const fetch = respond(200);
  vi.stubGlobal("fetch", fetch);
  saveEnquiry(draft);
  await Promise.all([sendSavedEnquiry(), sendSavedEnquiry()]);
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(readSavedEnquiry()).toBeNull();
});

it("keeps the message when the connection drops again", async () => {
  vi.stubGlobal("navigator", { onLine: false, locks: createLocks() });
  vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("network"); }));
  saveEnquiry(draft);
  expect((await sendSavedEnquiry())?.result).toMatchObject({ ok: false, offline: true });
  expect(readSavedEnquiry()).toEqual(draft);
});

it("hands a refused message back to the form instead of retrying forever", async () => {
  vi.stubGlobal("fetch", respond(400, { message: "Check the highlighted fields.", errors: { name: "Enter your name." } }));
  saveEnquiry(draft);
  const outcome = await sendSavedEnquiry();
  expect(outcome?.draft).toEqual(draft);
  expect(outcome?.result).toMatchObject({ offline: false, errors: { name: "Enter your name." } });
  expect(readSavedEnquiry()).toBeNull();
});

it.each(["not json", "null", "[]", '{"name":1}'])("ignores damaged storage: %s", (value) => {
  store.set("saved-enquiry", value);
  expect(readSavedEnquiry()).toBeNull();
});

it("reports when the browser blocks storage", () => {
  vi.stubGlobal("localStorage", { setItem: () => { throw new Error("blocked"); } });
  expect(saveEnquiry(draft)).toBe(false);
});
