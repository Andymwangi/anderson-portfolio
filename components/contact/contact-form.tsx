"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSignal } from "@/components/signal";
import { Select } from "@/components/ui/select";
import { sendContactEnquiry } from "@/lib/api/contact";
import { CONTACT_FIELDS, type ContactDraft, type ContactErrors, type ContactField, type ContactKind } from "@/lib/contact";
import { BUDGET_OPTIONS, ENGAGEMENT_RATES, SERVICE_OPTIONS, TIMELINE_OPTIONS } from "@/lib/contact-form";
import { clearSavedEnquiry, readSavedEnquiry, saveEnquiry, sendSavedEnquiry } from "@/lib/saved-enquiry";
import { site } from "@/lib/site";

const KINDS: { value: ContactKind; label: string }[] = [
  { value: "role", label: "Hiring for a role" },
  { value: "project", label: "Starting a project" },
];
const EMPTY: ContactDraft = { kind: "role", name: "", email: "", service: "", budget: "", timeline: "", message: "", website: "" };
const NOTE = "I reply within a day.";
const CHECK = "Check the highlighted fields.";
const SENT = "Sent. I reply within a day.";
const RESUMING = "Signal’s back. Sending your saved message.";
const SAVED = "Saved here. It sends from this page when the signal returns.";

/** The browser checks the typed fields. The dropdowns need their own check. */
const CHOICES = { service: "Choose a service.", budget: "Choose a budget.", timeline: "Choose when to talk." };

const isBlank = (draft: ContactDraft) => CONTACT_FIELDS.every((field) => !draft[field]);
/** Clears the form but stays on the same kind of message. */
const cleared = ({ kind }: ContactDraft): ContactDraft => ({ ...EMPTY, kind });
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
  const isProject = draft.kind === "project";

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
      setDraft((now) => (isBlank(now) ? saved : now));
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
        setDraft((now) => (CONTACT_FIELDS.every((field) => now[field] === outcome.draft[field]) ? cleared(now) : now));
        setErrors({});
        return setStatus(SENT);
      }
      setDraft((now) => (isBlank(now) ? outcome.draft : now));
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
    const missing = isProject ? Object.entries(CHOICES).filter(([id]) => !draft[id as ContactField]) : [];
    if (missing.length) return showErrors(CHECK, Object.fromEntries(missing));
    if (!on) return save();
    setSending(true);
    setStatus("Sending.");
    const result = await sendContactEnquiry(draft);
    setSending(false);
    if (result.ok) {
      clearSavedEnquiry();
      setDraft(cleared);
      setErrors({});
      setStatus(SENT);
    } else if (result.offline) {
      save();
    } else {
      showErrors(result.message, result.errors);
    }
  };

  const chooseKind = (kind: ContactKind) => {
    setDraft((now) => ({ ...now, kind }));
    setErrors({});
    setStatus((now) => (now === CHECK ? NOTE : now));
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
    <div className="grid gap-x-8 gap-y-6 md:grid-cols-[minmax(0,1fr)_236px]">
      <form ref={form} onSubmit={onSubmit} className="grid content-start gap-x-3.5 gap-y-3 md:grid-cols-2">
        <fieldset className="md:col-span-2">
          <legend className="text-sm font-medium">What is this about?</legend>
          <div className="mt-1 grid grid-cols-2 gap-1 rounded-[9px] border border-field p-1">
            {KINDS.map(({ value, label }) => (
              <label
                key={value}
                className="cursor-pointer rounded-md px-2 py-1.5 text-center text-sm font-medium text-muted transition-colors hover:text-ink has-[:checked]:bg-fill has-[:checked]:font-semibold has-[:checked]:text-on-fill has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
              >
                <input
                  type="radio"
                  name="kind"
                  value={value}
                  checked={draft.kind === value}
                  onChange={() => chooseKind(value)}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <Field id="name" label="Name" error={errors.name}>
          <input {...field("name")} maxLength={100} autoComplete="name" placeholder="Jane Doe" className="field" />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input {...field("email")} type="email" maxLength={254} autoComplete="email" placeholder="you@company.com" className="field" />
        </Field>
        {isProject && (
          <>
            <Field id="service" label="Service" error={errors.service}>
              {select("service", "Select a service", toOptions(SERVICE_OPTIONS))}
            </Field>
            <Field id="budget" label="Budget" error={errors.budget}>
              {select("budget", "Select a range", BUDGET_OPTIONS)}
            </Field>
            <Field id="timeline" label="When to talk" error={errors.timeline} wide>
              {select("timeline", "Select timing", toOptions(TIMELINE_OPTIONS))}
            </Field>
          </>
        )}
        <Field id="message" label={isProject ? "Project details" : "About the role"} error={errors.message} wide>
          <textarea {...field("message")} minLength={10} maxLength={5000} placeholder={isProject ? "Goals, stack, deadlines, links" : "Role, team, location, links"} className="field !h-[92px] resize-y py-[9px]" />
        </Field>
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor="website">Leave this empty</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" value={draft.website} onChange={(event) => setDraft({ ...draft, website: event.target.value })} />
        </div>
        <div className="flex items-center gap-3.5 md:col-span-2">
          <button type="submit" disabled={sending} className="btn btn-fill !rounded-[7px]">
            Send message
          </button>
          <p role="status" className="text-sm text-muted">
            {status}
          </p>
        </div>
      </form>
      <aside>
        <p>Or email me directly</p>
        <a href={`mailto:${site.email}`} className="link font-semibold">
          {site.email}
        </a>
        {isProject && (
          <>
            <h2 className="mb-2 mt-5 !text-[15px]">Indicative rates</h2>
            <dl>
              {ENGAGEMENT_RATES.map(({ label, kes, note }) => (
                <div key={label} className="border-t border-line py-2">
                  <dt className="flex justify-between gap-2 text-sm font-semibold">
                    {label} <span>{kes}</span>
                  </dt>
                  <dd className="text-[13px] text-muted">{note}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </aside>
    </div>
  );
}
