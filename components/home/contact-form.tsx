"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSignal } from "@/components/signal";
import { Select } from "@/components/ui/select";
import { sendContactEnquiry } from "@/lib/api/contact";
import { CONTACT_FIELDS, type ContactDraft, type ContactErrors, type ContactField } from "@/lib/contact";
import { BUDGET_OPTIONS, SERVICE_OPTIONS, TIMELINE_OPTIONS } from "@/lib/contact-form";
import { clearSavedEnquiry, readSavedEnquiry, saveEnquiry, sendSavedEnquiry } from "@/lib/saved-enquiry";

const EMPTY: ContactDraft = { name: "", email: "", service: "", budget: "", timeline: "", message: "", website: "" };
const NOTE = "I reply within a day.";
const SENT = "Sent. I reply within a day.";
const RESUMING = "Signal’s back. Sending your saved message.";
const SAVED = "Saved here. It sends when the signal returns.";

/** The browser checks the typed fields. The dropdowns need their own check. */
const CHOICES = { service: "Choose a service.", budget: "Choose a budget.", timeline: "Choose when to talk." };

const toOptions = (list: readonly string[]) => list.map((label) => ({ value: label, label }));

function Field({ id, label, error, wide, children }: { id: ContactField; label: string; error?: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={wide ? "md:col-span-2" : ""}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-[13px] text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const { on } = useSignal();
  const [draft, setDraft] = useState(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState(NOTE);
  const [sending, setSending] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const showErrors = useCallback((message: string, found: ContactErrors = {}) => {
    setErrors(found);
    setStatus(message);
    const first = CONTACT_FIELDS.find((field) => found[field]);
    if (first) form.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
  }, []);

  // Sends anything waiting on this device when the page opens with a signal, and each time it returns.
  useEffect(() => {
    const saved = readSavedEnquiry();
    if (!saved) return;
    if (!on) {
      setDraft((now) => (now === EMPTY ? saved : now));
      setStatus(SAVED);
      return;
    }
    setSending(true);
    setStatus(RESUMING);
    void sendSavedEnquiry().then((outcome) => {
      setSending(false);
      // Another tab got there first.
      if (!outcome) return setStatus((now) => (now === RESUMING ? NOTE : now));
      if (outcome.result.ok) {
        // Leaves the form alone if it was edited after saving.
        setDraft((now) => (CONTACT_FIELDS.every((field) => now[field] === outcome.draft[field]) ? EMPTY : now));
        setErrors({});
        return setStatus(SENT);
      }
      setDraft((now) => (now === EMPTY ? outcome.draft : now));
      if (outcome.result.offline) setStatus(SAVED);
      else showErrors(outcome.result.message, outcome.result.errors);
    });
  }, [on, showErrors]);

  const save = () => {
    setErrors({});
    setStatus(saveEnquiry(draft) ? SAVED : "This browser cannot save messages. Please send it when the signal returns.");
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    const missing = Object.entries(CHOICES).filter(([id]) => !draft[id as ContactField]);
    if (missing.length) return showErrors("Check the highlighted fields.", Object.fromEntries(missing));
    if (!on) return save();
    setSending(true);
    setStatus("Sending.");
    const result = await sendContactEnquiry(draft);
    setSending(false);
    if (result.ok) {
      clearSavedEnquiry();
      setDraft(EMPTY);
      setErrors({});
      setStatus(SENT);
    } else if (result.offline) {
      save();
    } else {
      showErrors(result.message, result.errors);
    }
  };

  const change = (id: ContactField, value: string) => {
    setDraft((now) => ({ ...now, [id]: value }));
    setErrors((now) => ({ ...now, [id]: undefined }));
  };

  const field = (id: ContactField) => ({
    id,
    name: id,
    required: true,
    value: draft[id],
    "aria-invalid": Boolean(errors[id]),
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
    onChange: (event: { target: { value: string } }) => change(id, event.target.value),
  });

  const select = (id: keyof typeof CHOICES, placeholder: string, options: readonly { value: string; label: string }[]) => (
    <Select
      id={id}
      value={draft[id]}
      onChange={(value) => change(id, value)}
      placeholder={placeholder}
      options={options}
      invalid={Boolean(errors[id])}
      describedBy={errors[id] ? `${id}-error` : undefined}
    />
  );

  return (
    <form ref={form} onSubmit={onSubmit} className="grid gap-x-3.5 gap-y-3 md:grid-cols-2">
      <Field id="name" label="Name" error={errors.name}>
        <input {...field("name")} maxLength={100} autoComplete="name" placeholder="Jane Doe" className="field" />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <input {...field("email")} type="email" maxLength={254} autoComplete="email" placeholder="you@company.com" className="field" />
      </Field>
      <Field id="service" label="Service" error={errors.service}>
        {select("service", "Select a service", toOptions(SERVICE_OPTIONS))}
      </Field>
      <Field id="budget" label="Budget" error={errors.budget}>
        {select("budget", "Select a range", BUDGET_OPTIONS)}
      </Field>
      <Field id="timeline" label="When to talk" error={errors.timeline} wide>
        {select("timeline", "Select timing", toOptions(TIMELINE_OPTIONS))}
      </Field>
      <Field id="message" label="Project details" error={errors.message} wide>
        <textarea {...field("message")} minLength={10} maxLength={5000} placeholder="Goals, stack, deadlines, links" className="field !h-[92px] resize-y py-[9px]" />
      </Field>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={draft.website} onChange={(event) => setDraft({ ...draft, website: event.target.value })} />
      </div>
      <div className="flex items-center gap-3.5 md:col-span-2">
        <button type="submit" disabled={sending} className="btn btn-fill !rounded-[7px]">
          Send enquiry
        </button>
        <p role="status" className="text-sm text-muted">
          {status}
        </p>
      </div>
    </form>
  );
}
