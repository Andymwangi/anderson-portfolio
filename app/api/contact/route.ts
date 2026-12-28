import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { BUDGET_OPTIONS } from "@/lib/contact-form";
import { contactErrors, contactSchema } from "@/lib/contact";
import { createRateLimiter } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 20_000;
const allow = createRateLimiter({ limit: 5, windowMs: 60 * 60 * 1000 });

const reply = (status: number, message: string, extra: object = {}) =>
  NextResponse.json({ message, ...extra }, { status });

export async function POST(request: Request) {
  const raw = await request.text();
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return reply(413, "That message is too long.");

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, "The message could not be read.");
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return reply(400, "Check the highlighted fields.", { errors: contactErrors(parsed.error) });
  }

  // Bots get the same answer as people, so they have nothing to adapt to.
  if (parsed.data.website) return reply(200, "Message sent.");

  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  if (!allow(ip || "unknown")) {
    return reply(429, "Too many messages from this connection. Try again in an hour, or email me directly.");
  }

  const user = process.env.GMAIL_EMAIL;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.error("Contact form: GMAIL_EMAIL or GMAIL_APP_PASSWORD is not set");
    return reply(503, "The form is not available right now. Please email me directly.");
  }

  const { data } = parsed;
  const { name, email, message } = data;
  const details =
    data.kind === "project"
      ? [
          `Service: ${data.service}`,
          `Budget: ${BUDGET_OPTIONS.find((option) => option.value === data.budget)?.label ?? data.budget}`,
          `When to talk: ${data.timeline}`,
        ]
      : ["About: a role"];
  try {
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
      connectionTimeout: 10_000,
      socketTimeout: 10_000,
    });
    await transport.sendMail({
      from: { name: "Portfolio contact form", address: user },
      to: user,
      replyTo: { name, address: email },
      subject: `${data.kind === "project" ? data.service : "Role"}: enquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        ...details,
        "",
        message,
      ].join("\n"),
    });
    return reply(200, "Message sent.");
  } catch (error) {
    console.error("Contact form: sending failed", error);
    return reply(502, "Your message was not sent. Please try again, or email me directly.");
  }
}
