import Link from "next/link";
import { Icon } from "@/components/icons";
import { profiles, site } from "@/lib/site";

const linkedIn = profiles.find(({ label }) => label === "LinkedIn");

export function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Get in touch</h2>
      <p className="mt-1.5">Hiring, or have something to build? I reply within a day.</p>
      <div className="mt-3.5 flex flex-wrap gap-2">
        <Link href="/contact" data-contact-button className="btn btn-fill">
          Send a message
        </Link>
        <a href={`mailto:${site.email}`} className="btn">
          <Icon name="letter" />
          {site.email}
        </a>
        {linkedIn && (
          <a href={linkedIn.href} className="btn">
            <Icon name={linkedIn.icon} />
            {linkedIn.label}
          </a>
        )}
        <a href={site.cv} download className="btn">
          <Icon name="download-minimalistic" />
          Download CV
        </a>
      </div>
    </section>
  );
}
