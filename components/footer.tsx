import Link from "next/link";
import { Icon } from "@/components/icons";
import { cards } from "@/components/social-cards";
import { SocialLink } from "@/components/social-link";
import { profiles, site } from "@/lib/site";

/** The space under it lets the last line clear the blur strip. */
export function Footer() {
  return (
    <footer className="border-t border-line text-sm max-md:pb-20">
      <div className="px-[18px] pb-5 pt-[22px] md:px-7">
        <h2>Let&apos;s connect</h2>
        <ul className="mt-3 flex flex-wrap gap-1.5 md:gap-2">
          {profiles.map(({ href, label, icon }) => (
            <li key={label}>
              <SocialLink href={href} label={label} icon={<Icon name={icon} />} card={cards[label]} />
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col justify-between gap-x-4 gap-y-1.5 border-t border-line px-[18px] py-4 text-muted md:flex-row md:px-7">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>
          <span lang="la">Invictus maneo.</span> I remain unvanquished.
        </p>
        <nav aria-label="Legal" className="flex gap-4">
          {["Privacy", "Terms", "Cookies"].map((label) => (
            <Link key={label} href={`/${label.toLowerCase()}`} className="link">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
