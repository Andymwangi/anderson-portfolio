import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { PageBar } from "@/components/page-bar";
import { Sheet } from "@/components/sheet";

export function LegalPage({ title, intro, updated, children }: { title: string; intro: string; updated: string; children: ReactNode }) {
  return (
    <Sheet>
      <PageBar href="/" label="Home" />
      <main className="max-w-[696px] px-[18px] pb-8 pt-5 md:px-7 md:pt-[26px] [&_a]:underline [&_a]:underline-offset-[3px] [&_h2]:mb-1 [&_h2]:mt-6 [&_li]:mt-1 [&_p+p]:mt-2.5 [&_ul]:list-disc [&_ul]:pl-4">
        <h1 className="text-[26px] font-semibold leading-[1.2] tracking-[-0.4px]">{title}</h1>
        <p className="text-sm text-muted">Last updated {updated}</p>
        <p className="!mt-4 text-[17px]">{intro}</p>
        {children}
      </main>
      <Footer />
    </Sheet>
  );
}
