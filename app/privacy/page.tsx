import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy, Anderson Mwangi",
  description: "What this site stores and what happens to a message you send.",
};

const sections = [
  {
    title: "When you send a message",
    detail:
      "The contact form sends me your name, email address and message by email, through Gmail. I use them to reply. I don’t share them or add you to a mailing list.",
  },
  {
    title: "What your browser keeps",
    detail:
      "If you switch between light and dark, that choice is saved in your browser. There are no advertising or analytics cookies.",
  },
  {
    title: "What the server sees",
    detail:
      "The hosting provider may log basic request details, such as your IP address, to keep the site running. The contact form also uses your IP address briefly, in memory, to limit spam.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-[720px] px-6 py-10 lg:py-16">
      <Link href="/" className="inline-flex items-center gap-2 py-2 font-medium hover:text-accent">
        <Icon name="arrow-left" size={18} />
        {site.name}
      </Link>
      <h1 className="mt-10 text-[44px] leading-tight tracking-[-0.02em] lg:text-[60px]">Privacy</h1>
      {sections.map(({ title, detail }) => (
        <section key={title} className="mt-10">
          <h2 className="text-[26px]">{title}</h2>
          <p className="mt-2 text-lg leading-relaxed text-muted">{detail}</p>
        </section>
      ))}
      <p className="mt-10 text-lg leading-relaxed text-muted">
        To see or delete a message you sent, write to{" "}
        <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-4">
          {site.email}
        </a>
        .
      </p>
    </main>
  );
}
