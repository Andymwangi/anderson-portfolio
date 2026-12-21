import Link from "next/link";
import { ContactForm } from "@/components/home/contact-form";
import { profiles, site } from "@/lib/site";
import { currentMonth } from "@/lib/timeline";

export function Contact() {
  return (
    <div className="bg-field text-on-field">
      <div className="shell">
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="grid gap-8 pb-10 pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-24 lg:pb-[88px] lg:pt-28"
        >
          <div className="flex flex-col items-start gap-5 lg:gap-7">
            <h2
              id="contact-heading"
              className="text-[46px] leading-[1.06] tracking-[-0.02em] lg:text-[76px] lg:leading-[1.04]"
            >
              Tell me what keeps breaking.
            </h2>
            <p className="text-[17px] text-on-field-muted lg:text-xl">
              I read every message myself and reply within a day.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="border-b border-on-field-muted py-1 text-lg font-medium hover:border-on-field lg:text-[22px]"
            >
              {site.email}
            </a>
          </div>
          <ContactForm />
        </section>

        <footer className="flex flex-col-reverse gap-5 border-t border-field-line pb-8 pt-6 lg:flex-row lg:justify-between lg:pb-10 lg:pt-7">
          <p className="text-on-field-muted">
            {site.name}, {site.location}, {currentMonth().year}
          </p>
          <ul className="flex justify-between gap-4 lg:gap-7">
            {profiles.map(({ href, label }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.cv} download="Anderson-Mwangi-CV.pdf" className="underline-offset-4 hover:underline">
                CV
              </a>
            </li>
            <li>
              <Link href="/privacy" className="underline-offset-4 hover:underline">
                Privacy
              </Link>
            </li>
          </ul>
        </footer>
      </div>
    </div>
  );
}
