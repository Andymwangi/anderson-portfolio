import Image, { getImageProps, type StaticImageData } from "next/image";
import { Icon } from "@/components/icons";
import { Portrait } from "@/components/portrait";
import { SignalSwitch } from "@/components/signal";
import { ThemeToggle } from "@/components/theme-toggle";
import { profiles, site } from "@/lib/site";
import type { Scene } from "@/lib/scene";
import oceanDay from "@/public/ocean/cover.jpg";
import oceanNight from "@/public/ocean/cover-night.jpg";
import savannaDay from "@/public/savanna/cover.jpg";
import savannaNight from "@/public/savanna/cover-night.jpg";

const banner = "h-[132px] w-full object-cover md:h-[204px] md:rounded-t-[14px] [[data-signal=off]_&]:rounded-none";
const sizes = "(min-width: 816px) 816px, 100vw";

/** The day and night versions of a cover. They are lazy, so only the one on show is fetched. */
function Cover({ scene, day, night, className }: { scene: Scene; day: StaticImageData; night: StaticImageData; className: string }) {
  return (
    <div className={`scene-blend scene-${scene}`}>
      <Image src={day} alt="" placeholder="blur" sizes={sizes} data-cover={`${scene}-day`} className={`dark:hidden ${className} ${banner}`} />
      <Image src={night} alt="" placeholder="blur" sizes={sizes} data-cover={`${scene}-night`} className={`hidden dark:block ${className} ${banner}`} />
    </div>
  );
}

/** Fetches the first cover early. The theme follows the device unless the visitor has changed it. */
function FirstCover({ src, theme }: { src: StaticImageData; theme: "light" | "dark" }) {
  const { props } = getImageProps({ src, alt: "", sizes });
  return (
    <link rel="preload" as="image" href={props.src} imageSrcSet={props.srcSet} imageSizes={sizes} media={`(prefers-color-scheme: ${theme})`} fetchPriority="high" />
  );
}

export function Header() {
  return (
    <header>
      <FirstCover src={oceanDay} theme="light" />
      <FirstCover src={oceanNight} theme="dark" />
      <div className="grid *:[grid-area:1/1]">
        <Cover scene="savanna" day={savannaDay} night={savannaNight} className="object-[50%_24%]" />
        <Cover scene="ocean" day={oceanDay} night={oceanNight} className="object-[50%_22%]" />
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
