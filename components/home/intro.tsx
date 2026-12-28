import Link from "next/link";
import { facts } from "@/lib/content/profile";

export function Intro() {
  return (
    <section aria-label="Introduction" className="px-[18px] pb-5 pt-4 md:px-7 md:pb-6 md:pt-[18px]">
      <p className="max-w-[620px] text-[19px] leading-[1.42]">
        I build production-grade systems, from offline-first mobile apps to hardened backend APIs and cloud
        infrastructure. Based in Nairobi, working globally.
      </p>
      <Link href="/contact" data-contact-button className="btn btn-fill mt-3.5">
        Contact me
      </Link>
      <dl className="mt-3.5 grid grid-cols-2 gap-x-5 gap-y-3 text-sm md:mt-5 md:grid-cols-[230px_180px_140px_100px] md:gap-x-6">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-[13px] text-muted">{label}</dt>
            <dd className="whitespace-pre-line font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
