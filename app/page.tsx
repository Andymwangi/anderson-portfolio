import { Clients } from "@/components/home/clients";
import { Contact } from "@/components/home/contact";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Work } from "@/components/home/work";

/** Rebuilt daily so the bead timeline and footer year keep up with the calendar. */
export const revalidate = 86400;

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Clients />
      <Work />
      <Experience />
      <Contact />
    </main>
  );
}
