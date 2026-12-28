import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { Footer } from "@/components/footer";
import { PageBar } from "@/components/page-bar";
import { Sheet } from "@/components/sheet";
import { SignalSwitch } from "@/components/signal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Anderson Mwangi about a role or a project.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Sheet>
      <PageBar href="/" label="Home" />
      <main className="px-[18px] pb-8 pt-5 md:px-7 md:pt-[26px]">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <h1 className="text-[26px] font-semibold leading-[1.2] tracking-[-0.4px]">Contact</h1>
            <p className="text-muted">Tell me about the role or the project.</p>
          </div>
          <SignalSwitch />
        </div>
        <ContactForm />
      </main>
      <Footer />
    </Sheet>
  );
}
