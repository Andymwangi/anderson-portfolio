"use client";

import { useRef, useState, type FormEvent } from "react";
import { sendContactMessage, type ContactResult } from "@/lib/api/contact";
import type { ContactField } from "@/lib/contact";

const INPUT =
  "w-full rounded border border-on-field-muted bg-on-field/10 px-4 text-[17px] text-on-field aria-[invalid=true]:border-2 aria-[invalid=true]:border-on-field";

export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<ContactResult | null>(null);
  const status = useRef<HTMLParagraphElement>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: string) => String(data.get(name) ?? "");

    setSending(true);
    setResult(null);
    const next = await sendContactMessage({
      name: read("name"),
      email: read("email"),
      message: read("message"),
      website: read("website"),
    });
    setSending(false);
    setResult(next);
    if (next.ok) form.reset();
    status.current?.focus();
  };

  const errors = result && !result.ok ? result.errors : undefined;
  const invalid = (field: ContactField) => ({
    "aria-invalid": Boolean(errors?.[field]),
    "aria-describedby": errors?.[field] ? `${field}-error` : undefined,
  });
  const errorText = (field: ContactField) =>
    errors?.[field] ? (
      <p id={`${field}-error`} className="mt-1.5 font-medium">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div>
        <label htmlFor="name" className="mb-2 block font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          maxLength={100}
          className={`h-[52px] ${INPUT}`}
          {...invalid("name")}
        />
        {errorText("name")}
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          className={`h-[52px] ${INPUT}`}
          {...invalid("email")}
        />
        {errorText("email")}
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block font-medium">
          What are you working on?
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          className={`block h-[132px] resize-y py-3 ${INPUT}`}
          {...invalid("message")}
        />
        {errorText("message")}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col items-start gap-4">
        <button
          type="submit"
          disabled={sending}
          className="w-full rounded bg-on-field px-[26px] py-3.5 text-[17px] font-semibold text-[#9B1230] transition-opacity hover:opacity-90 disabled:opacity-70 lg:w-auto"
        >
          {sending ? "Sending…" : "Send message"}
        </button>
        <p ref={status} tabIndex={-1} role="status" className="font-medium outline-none">
          {result ? (result.ok ? "Message sent. I’ll reply within a day." : result.message) : null}
        </p>
      </div>
    </form>
  );
}
