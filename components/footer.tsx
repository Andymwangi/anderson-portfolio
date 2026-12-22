import Link from "next/link";
import { site } from "@/lib/site";

/** The space under it lets the last line clear the blur strip. */
export function Footer() {
  return (
    <footer className="flex flex-col justify-between gap-x-4 gap-y-1.5 border-t border-line px-[18px] py-4 text-sm text-muted max-md:pb-20 md:flex-row md:px-7">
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
    </footer>
  );
}
