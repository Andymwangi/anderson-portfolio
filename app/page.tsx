import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { Education } from "@/components/home/education";
import { Experience } from "@/components/home/experience";
import { Header } from "@/components/home/header";
import { Intro } from "@/components/home/intro";
import { Services, Stack } from "@/components/home/skills";
import { Tabs } from "@/components/home/tabs";
import { Work } from "@/components/home/work";
import { Sheet } from "@/components/sheet";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <Sheet>
      <Header />
      <main>
        <Intro />
        <Tabs
          content={{
            work: <Work />,
            experience: <Experience />,
            services: <Services />,
            stack: <Stack />,
            education: <Education />,
            about: <About />,
            contact: <Contact />,
          }}
        />
      </main>
      <Footer />
    </Sheet>
  );
}
