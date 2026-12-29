import Image from "next/image";
import { Icon } from "@/components/icons";
import { Portrait } from "@/components/portrait";
import { SignalSwitch } from "@/components/signal";
import { ThemeToggle } from "@/components/theme-toggle";
import { profiles, site } from "@/lib/site";
import oceanCover from "@/public/ocean/cover.jpg";
import savannaCover from "@/public/savanna/cover.jpg";

const banner = "h-[132px] w-full object-cover md:h-[204px] md:rounded-t-[14px] [[data-signal=off]_&]:rounded-none";

export function Header() {
  return (
    <header>
      <div className="grid *:[grid-area:1/1]">
        <Image
          src={savannaCover}
          alt=""
          preload
          fetchPriority="high"
          sizes="(min-width: 816px) 816px, 100vw"
          className={`scene-blend scene-savanna object-[50%_24%] ${banner}`}
        />
        {/* Lazy, so it is only fetched when the ocean is the scene on show. */}
        <Image
          src={oceanCover}
          alt=""
          placeholder="blur"
          sizes="(min-width: 816px) 816px, 100vw"
          className={`scene-blend scene-ocean object-[50%_22%] ${banner}`}
        />
      </div>
      <div className="flex items-start justify-between pl-[18px] pr-[18px] md:px-7">
        <Portrait
          crop="shoulders"
          className="-mt-[52px] h-[92px] w-[92px] ring-4 ring-sheet md:-mt-[74px] md:h-[132px] md:w-[132px]"
        />
        <div className="mt-3.5 flex gap-2">
          <SignalSwitch />
          <ThemeToggle />
          <a href={site.cv} download className="btn">
            <Icon name="download-minimalistic" />
            Download CV
          </a>
        </div>
      </div>
      <div className="flex flex-col gap-2 px-[18px] pt-3 md:flex-row md:items-end md:justify-between md:pl-7 md:pr-[19px]">
        <div>
          <h1 className="text-[26px] font-semibold leading-[1.2] tracking-[-0.4px]">{site.name}</h1>
          <p className="text-muted">{site.role}</p>
        </div>
        <ul className="flex gap-1.5 max-md:-ml-2">
          {profiles.map(({ href, label, icon, size }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-raise hover:text-ink"
              >
                <Icon name={icon} size={size} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
