import Link from "next/link";
import { Icon } from "@/components/icons";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Get in touch</h2>
      <p className="mt-1.5">Hiring, or have something to build? I reply within a day.</p>
      <div className="mt-3.5 flex flex-wrap gap-2">
        <Link href="/contact" data-contact-button className="btn btn-fill">
          Send a message
        </Link>
        <a href={site.cv} download className="btn">
          <Icon name="download-minimalistic" />
          Download CV
        </a>
      </div>
    </section>
  );
}
