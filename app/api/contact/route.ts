import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactErrors, contactSchema } from "@/lib/contact";
import { acknowledgementEmail, enquiryEmail } from "@/lib/emails";
import { createRateLimiter } from "@/lib/rate-limit";
import { site } from "@/lib/site";

const MAX_BODY_BYTES = 20_000;
const allow = createRateLimiter({ limit: 5, windowMs: 60 * 60 * 1000 });
/** Nobody can use the form to fill someone else's inbox. */
const allowAcknowledgement = createRateLimiter({ limit: 2, windowMs: 24 * 60 * 60 * 1000 });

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
  const { name, email } = data;
  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 10_000,
    socketTimeout: 10_000,
  });
  try {
    await transport.sendMail({
      from: { name: "Portfolio contact form", address: user },
      to: user,
      replyTo: { name, address: email },
      ...enquiryEmail(data),
    });
  } catch (error) {
    console.error("Contact form: sending failed", error);
    return reply(502, "Your message was not sent. Please try again, or email me directly.");
  }

  // The enquiry has arrived by now, so a problem here is not the sender's to fix.
  if (allowAcknowledgement(email.toLowerCase())) {
    try {
      await transport.sendMail({
        from: { name: site.name, address: user },
        to: email,
        // Tells mail servers not to answer this with an automatic reply of their own.
        headers: { "Auto-Submitted": "auto-replied", "X-Auto-Response-Suppress": "All" },
        ...acknowledgementEmail(data),
      });
    } catch (error) {
      console.error("Contact form: acknowledgement failed", error);
    }
  }
  return reply(200, "Message sent.");
}
