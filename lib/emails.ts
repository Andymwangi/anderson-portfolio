import type { z } from "zod";
import type { contactSchema } from "@/lib/contact";
import { BUDGET_OPTIONS } from "@/lib/contact-form";
import { profiles, site } from "@/lib/site";

export type Enquiry = z.infer<typeof contactSchema>;
export type Mail = { subject: string; text: string; html: string };

const FONT = "font-family:'Segoe UI',Helvetica,Arial,sans-serif";
const INK = "#2a1b14";
const MUTED = "#6a584d";
const LINE = "#c6d3d9";
const ACCENT = "#7a3f1c";

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = (text: string) => text.replace(/[&<>"']/g, (character) => ENTITIES[character]);

const paragraph = (html: string) => `<p style="margin:0 0 16px;${FONT};font-size:16px;line-height:1.55;color:${INK}">${html}</p>`;
const link = (href: string, label: string) => `<a href="${escape(href)}" style="color:${ACCENT};font-weight:600">${escape(label)}</a>`;
const button = (href: string, label: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 20px"><tr><td style="border-radius:999px;background:${INK}"><a href="${escape(href)}" style="display:inline-block;padding:11px 22px;${FONT};font-size:15px;font-weight:600;color:#f3f7f8;text-decoration:none">${escape(label)}</a></td></tr></table>`;

/** Mail apps ignore most CSS, so this is tables and inline styles. `preview` is the line shown next to the subject. */
function layout({ preview, top = "", body, footer }: { preview: string; top?: string; body: string; footer: string }) {
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#d9e4e9">
<div style="display:none;max-height:0;overflow:hidden">${escape(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#d9e4e9"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#f3f7f8;border-radius:14px;overflow:hidden">
${top}<tr><td style="padding:28px 28px 12px">${body}</td></tr>
<tr><td style="padding:16px 28px 22px;border-top:1px solid ${LINE};${FONT};font-size:13px;line-height:1.5;color:${MUTED}">${footer}</td></tr>
</table>
</td></tr></table>
</body>
</html>`;
}

/** What lands in my inbox. */
export function enquiryEmail(data: Enquiry): Mail {
  const { name, email, message } = data;
  const topic = data.kind === "project" ? data.service : "Role";
  const facts: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ...(data.kind === "project"
      ? ([
          ["Service", data.service],
          ["Budget", BUDGET_OPTIONS.find((option) => option.value === data.budget)?.label ?? data.budget],
          ["When to talk", data.timeline],
        ] as [string, string][])
      : ([["About", "a role"]] as [string, string][])),
  ];
  const subject = `${topic}: enquiry from ${name}`;
  const reply = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: your message to ${site.name}`)}`;
  const rows = facts
    .map(
      ([label, value]) =>
        `<tr><td style="padding:7px 16px 7px 0;${FONT};font-size:14px;color:${MUTED};white-space:nowrap;vertical-align:top">${escape(label)}</td><td style="padding:7px 0;${FONT};font-size:15px;font-weight:600;color:${INK};word-break:break-word">${escape(value)}</td></tr>`,
    )
    .join("");

  return {
    subject,
    text: [...facts.map(([label, value]) => `${label}: ${value}`), "", message].join("\n"),
    html: layout({
      preview: message.slice(0, 120),
      body: `<p style="margin:0 0 4px;${FONT};font-size:13px;font-weight:600;color:${ACCENT}">${data.kind === "project" ? "New project enquiry" : "New message about a role"}</p>
<h1 style="margin:0 0 14px;${FONT};font-size:24px;line-height:1.25;color:${INK}">${escape(name)}</h1>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 18px">${rows}</table>
<div style="margin:0 0 18px;padding:16px 18px;background:#e6eef1;border-left:3px solid ${ACCENT};border-radius:0 8px 8px 0;${FONT};font-size:16px;line-height:1.55;color:${INK};white-space:pre-wrap;word-break:break-word">${escape(message)}</div>
${button(reply, "Reply")}`,
      footer: `Sent from the contact form at ${link(`${site.url}/contact`, "andymwangi.dev")}. Pressing reply in your mail app also goes to the sender.`,
    }),
  };
}

/** Only a plain first name is used. Anything else could turn this into a way to send strangers a message. */
function greeting(name: string) {
  const first = name.trim().split(/\s+/)[0];
  return /^\p{L}[\p{L}'’-]{0,29}$/u.test(first) ? `Hello ${first},` : "Hello,";
}

/** What the sender gets back. It never repeats what they typed, because the address may not be theirs. */
export function acknowledgementEmail({ name, kind }: Pick<Enquiry, "name" | "kind">): Mail {
  const hello = greeting(name);
  const thanks = "Thank you for getting in touch. Your message has reached me, and I will reply as soon as I can, usually within a day.";
  const more =
    kind === "project"
      ? "If you have anything to add, such as a brief, designs or a deadline, just reply to this email."
      : "If you have anything to add, such as a job description or a good time to talk, just reply to this email.";
  const why = "You are getting this because your address was entered in the contact form at andymwangi.dev. If that was not you, you can ignore it.";
  const work = `${site.url}/#work`;
  const cv = `${site.url}${site.cv}`;
  const links = profiles.filter(({ label }) => label !== "Email");

  return {
    subject: "Thank you for your message",
    text: [
      hello,
      thanks,
      more,
      `In the meantime, you can see my work at ${work}${kind === "role" ? ` or download my CV at ${cv}` : ""}`,
      `${site.name}\n${site.role}\n${site.url}`,
      why,
    ].join("\n\n"),
    html: layout({
      preview: "Your message has reached me. I will reply as soon as I can.",
      top: `<tr><td style="font-size:0;line-height:0"><img src="${site.url}/email/cover.jpg" width="600" alt="" style="display:block;width:100%;height:auto;border:0"></td></tr>\n`,
      body: `${paragraph(escape(hello))}
${paragraph(thanks)}
${paragraph(more)}
${button(work, "See my work")}
${kind === "role" ? paragraph(`You can also ${link(cv, "download my CV")}.`) : ""}
<p style="margin:0 0 16px;${FONT};font-size:16px;line-height:1.45;color:${INK}"><strong>${site.name}</strong><br><span style="font-size:14px;color:${MUTED}">${site.role}</span></p>`,
      footer: `${links.map(({ href, label }) => link(href, label)).join(" &nbsp;·&nbsp; ")}<br><br>${why}`,
    }),
  };
}
