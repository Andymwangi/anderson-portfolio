import Link from "next/link";
import { Icon } from "@/components/icons";
import { Portrait } from "@/components/portrait";
import { site } from "@/lib/site";

/** Top bar for every page except the home page. */
export function PageBar({ href, label }: { href: string; label: string }) {
  return (
    <header className="flex h-[54px] items-center justify-between border-b border-line px-[18px] text-sm md:px-7">
      <Link href={href} className="flex items-center gap-1.5 py-2 font-medium hover:text-accent">
        <Icon name="prev" size={18} />
        {label}
      </Link>
      <Link href="/" className="flex items-center gap-2 font-semibold hover:text-accent">
        <Portrait crop="face" className="h-[30px] w-[30px]" />
        {site.name}
      </Link>
    </header>
  );
}
