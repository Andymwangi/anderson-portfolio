import { ContactForm } from "@/components/home/contact-form";
import { ENGAGEMENT_RATES } from "@/lib/contact-form";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Start a project</h2>
      <div className="mt-3.5 grid gap-x-8 gap-y-6 md:grid-cols-[minmax(0,1fr)_236px]">
        <ContactForm />
        <div>
          <p>Or email me directly</p>
          <a href={`mailto:${site.email}`} className="link font-semibold">
            {site.email}
          </a>
          <h3 className="mb-2 mt-5">Indicative rates</h3>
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
        </div>
      </div>
    </section>
  );
}
