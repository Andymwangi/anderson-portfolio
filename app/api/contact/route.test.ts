import type { SendMailOptions } from "nodemailer";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BUDGET_OPTIONS } from "@/lib/contact-form";

/** Enquiries as they would be sent, and the acknowledgements that follow them. */
const sent: string[] = [];
const acknowledged: string[] = [];
const OWNER = "owner@example.com";
let failWith: Error | null = null;
let failAcknowledgement = false;

// Mail is composed by the real library and captured, so headers are checked as they would be sent.
vi.mock("nodemailer", async (original) => {
  const real = (await original<typeof import("nodemailer")>()).default;
  return {
    default: {
      createTransport: () => ({
        sendMail: async (options: SendMailOptions) => {
          if (failWith) throw failWith;
          const info = await real.createTransport({ streamTransport: true, buffer: true }).sendMail(options);
          if (options.to === OWNER) sent.push(String(info.message));
          else if (failAcknowledgement) throw new Error("550 no such address");
          else acknowledged.push(String(info.message));
        },
      }),
    },
  };
});

const valid = {
  kind: "project",
  name: "Jane Doe",
  email: "jane@example.com",
  service: "Cloud & DevOps",
  budget: "100k_500k",
  timeline: "Within 30 days",
  message: "We need an offline app for field staff.",
};

async function post(body: unknown, ip = "1.1.1.1") {
  const { POST } = await import("./route");
  const request = new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "x-real-ip": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  const response = await POST(request);
  return { status: response.status, body: await response.json() };
}

const decodeQuotedPrintable = (text: string) =>
  Buffer.from(
    text.replace(/=\r\n/g, "").replace(/=([0-9A-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16))),
    "latin1",
  ).toString("utf8");

beforeEach(() => {
  vi.resetModules();
  sent.length = 0;
  acknowledged.length = 0;
  failWith = null;
  failAcknowledgement = false;
  vi.stubEnv("GMAIL_EMAIL", OWNER);
  vi.stubEnv("GMAIL_APP_PASSWORD", "secret");
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/contact", () => {
  it("sends a valid message with the visitor as reply-to", async () => {
    expect((await post(valid)).status).toBe(200);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toContain("Reply-To: Jane Doe <jane@example.com>");
    expect(sent[0]).toContain("To: owner@example.com");
    expect(sent[0]).toContain("Subject: Cloud & DevOps: enquiry from Jane Doe");
    expect(sent[0]).toContain("When to talk: Within 30 days");
    expect(sent[0]).toContain(valid.message);
  });

  it("sends a message about a role without project details", async () => {
    const { kind, service, budget, timeline, ...person } = valid;
    expect(kind).toBe("project");
    // The form sends its empty project fields too.
    for (const extra of [{}, { service: "", budget: "", timeline: "" }, { service, budget, timeline }]) {
      expect((await post({ ...person, ...extra, kind: "role" })).status).toBe(200);
      const mail = sent.at(-1);
      expect(mail).toContain("Subject: Role: enquiry from Jane Doe");
      expect(mail).toContain(valid.message);
      expect(mail).not.toMatch(/Service:|Budget:|When to talk:/);
    }
  });

  it("treats a message without a kind as a project", async () => {
    const { kind: _, ...older } = valid;
    expect((await post(older)).status).toBe(200);
    expect(sent[0]).toContain("Subject: Cloud & DevOps: enquiry from Jane Doe");
    expect((await post({ ...older, service: "" })).body.errors).toHaveProperty("service");
  });

  it("tells the sender it arrived, without repeating what was typed", async () => {
    expect((await post({ ...valid, message: "Buy cheap watches at spam.example" })).status).toBe(200);
    expect(acknowledged).toHaveLength(1);
    expect(acknowledged[0]).toContain("To: jane@example.com");
    expect(acknowledged[0]).toContain("From: Anderson Mwangi <owner@example.com>");
    expect(acknowledged[0]).toContain("Auto-Submitted: auto-replied");
    expect(acknowledged[0]).toContain("Hello Jane,");
    expect(acknowledged[0]).not.toContain("watches");
  });

  it("still succeeds when the acknowledgement cannot be sent", async () => {
    failAcknowledgement = true;
    expect((await post(valid)).status).toBe(200);
    expect(sent).toHaveLength(1);
  });

  it("does not acknowledge a message that never arrived", async () => {
    failWith = new Error("offline");
    expect((await post(valid)).status).toBe(502);
    expect(acknowledged).toHaveLength(0);
  });

  it("acknowledges one address twice a day at most, whoever is sending", async () => {
    for (const [i, email] of ["a@example.com", "A@example.com", "a@example.com"].entries()) {
      expect((await post({ ...valid, email }, `3.3.3.${i}`)).status).toBe(200);
    }
    expect(sent).toHaveLength(3);
    expect(acknowledged).toHaveLength(2);
  });

  it("rejects an unknown kind", async () => {
    expect((await post({ ...valid, kind: "spam" })).status).toBe(400);
    expect(sent).toHaveLength(0);
  });

  it.each(BUDGET_OPTIONS)("accepts the budget $value and shows its label in the email", async ({ value, label }) => {
    expect((await post({ ...valid, budget: value })).status).toBe(200);
    const encoded = sent[0].split("\r\n\r\n").slice(1).join("");
    const body = /base64/i.test(sent[0]) ? Buffer.from(encoded, "base64").toString() : decodeQuotedPrintable(encoded);
    expect(body).toContain(`Budget: ${label}`);
  });

  it("names every field that needs fixing", async () => {
    const { status, body } = await post({ name: " ", email: "nope", service: "Magic", budget: "", message: "short" });
    expect(status).toBe(400);
    expect(Object.keys(body.errors).sort()).toEqual(["budget", "email", "message", "name", "service", "timeline"]);
    expect(sent).toHaveLength(0);
  });

  it.each([["not json"], ["null"], ["[]"], ["{}"], [""]])("rejects a malformed body: %s", async (body) => {
    expect((await post(body)).status).toBe(400);
    expect(sent).toHaveLength(0);
  });

  it("rejects line breaks in the name, so headers cannot be injected", async () => {
    expect((await post({ ...valid, name: "Jane\r\nBcc: other@example.com" })).status).toBe(400);
    expect(sent).toHaveLength(0);
  });

  it("accepts a message at the limit and rejects one past it", async () => {
    expect((await post({ ...valid, message: "a".repeat(5000) })).status).toBe(200);
    expect((await post({ ...valid, message: "a".repeat(5001) })).status).toBe(400);
    expect((await post({ ...valid, message: "a".repeat(30_000) })).status).toBe(413);
  });

  it("quietly drops messages from bots that fill in the hidden field", async () => {
    expect((await post({ ...valid, website: "https://spam.example" })).status).toBe(200);
    expect(sent).toHaveLength(0);
  });

  it("limits one connection without affecting another", async () => {
    for (let i = 0; i < 5; i++) expect((await post(valid)).status).toBe(200);
    expect((await post(valid)).status).toBe(429);
    expect((await post(valid, "2.2.2.2")).status).toBe(200);
  });

  it("does not leak internal errors", async () => {
    failWith = new Error("535 bad credentials for owner@example.com");
    const { status, body } = await post(valid);
    expect(status).toBe(502);
    expect(JSON.stringify(body)).not.toContain("535");
  });

  it("answers clearly when mail is not configured", async () => {
    vi.stubEnv("GMAIL_APP_PASSWORD", "");
    expect((await post(valid)).status).toBe(503);
  });
});
