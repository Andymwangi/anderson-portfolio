import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "@/components/home/mobile-menu";
import { Icon } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { homeLinks, site } from "@/lib/site";

const COLUMN = "px-6 lg:pl-[max(5rem,calc((100vw-90rem)/2+5rem))] lg:pr-8 xl:pr-16";

export function Hero() {
  return (
    <div className="bg-field text-on-field lg:grid lg:min-h-[min(52.5rem,100svh)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr_auto]">
      <header className={`relative flex items-center justify-between py-3 lg:py-5 ${COLUMN}`}>
        <Link href="/" className="whitespace-nowrap font-display text-[19px] lg:text-xl">
          {site.name}
        </Link>
        <div className="flex items-center gap-1 lg:gap-3 xl:gap-6">
          <nav aria-label="Main" className="hidden gap-5 font-medium lg:flex xl:gap-8">
            {homeLinks.map((link) => (
              <a key={link.href} href={link.href} className="underline-offset-8 hover:underline">
                {link.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
          <MobileMenu />
        </div>
      </header>

      <div className="relative h-[360px] lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:h-auto">
        <Image
          src="/portrait.jpg"
          alt="Anderson Mwangi in a dark suit and glasses, looking at the camera."
          fill
          priority
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover object-top"
        />
      </div>

      <div className={`flex flex-col justify-center gap-5 pb-9 pt-8 lg:gap-8 lg:py-10 ${COLUMN}`}>
        <h1 className="text-[42px] leading-[1.08] tracking-[-0.02em] lg:text-[clamp(3.25rem,5.3vw,4.75rem)] lg:leading-[1.04]">
          I build systems that keep working when the signal doesn’t.
        </h1>
        <p className="max-w-[600px] text-[17px] text-on-field-muted lg:text-xl lg:leading-normal">
          Full-stack and mobile engineer in Nairobi. I make offline-first apps, contract and case systems, and the APIs
          underneath them.
        </p>
        <div className="mt-1 flex items-center gap-6 text-[17px] lg:mt-0 lg:gap-7">
          <a
            href="#work"
            className="rounded bg-on-field px-6 py-3.5 font-semibold text-[#9B1230] transition-opacity hover:opacity-90"
          >
            See the work
          </a>
          <a
            href={site.cv}
            download="Anderson-Mwangi-CV.pdf"
            className="flex items-center gap-2 border-b border-on-field-muted py-2 font-medium hover:border-on-field"
          >
            Download CV
            <Icon name="arrow-down" size={18} />
          </a>
        </div>
      </div>

      <p className={`hidden gap-3 pb-14 lg:flex ${COLUMN}`}>
        <span className="text-on-field-muted">Now</span>
        <span className="font-medium">Mobile and backend developer, Tradecare Africa</span>
      </p>
    </div>
  );
}
