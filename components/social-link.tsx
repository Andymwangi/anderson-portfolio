"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";

/** The furthest the card leans towards the pointer, in pixels. */
const LEAN = 18;

/** A link with a card above it that shows on hover and keyboard focus. A tap skips the card and opens the link. */
export function SocialLink({ href, label, icon, card }: { href: string; label: string; icon: ReactNode; card: ReactNode }) {
  const [open, setOpen] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);

  function lean({ clientX }: PointerEvent) {
    if (!link.current) return;
    const { left, width } = link.current.getBoundingClientRect();
    const across = Math.max(-1, Math.min(1, (clientX - left - width / 2) / (width / 2)));
    link.current.style.setProperty("--lean", `${(across * LEAN).toFixed(1)}px`);
  }

  return (
    <a
      ref={link}
      href={href}
      aria-label={label}
      onPointerEnter={(event) => event.pointerType !== "touch" && setOpen(true)}
      onPointerMove={lean}
      onPointerLeave={() => setOpen(false)}
      onFocus={(event) => event.currentTarget.matches(":focus-visible") && setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      className="btn relative !px-3 max-md:!px-2.5"
    >
      {icon}
      {label}
      {/* The padding joins the card to the link, so the pointer can move onto the card without closing it.
          Small screens have no room for it, and it would widen the page. */}
      <span
        aria-hidden="true"
        className={`absolute bottom-full left-0 z-30 block w-[288px] max-md:hidden origin-bottom-left whitespace-normal pb-2.5 text-left font-normal transition duration-200 ease-out motion-reduce:!translate-x-0 ${
          open ? "visible translate-x-[var(--lean,0px)]" : "invisible translate-y-2 scale-95 opacity-0"
        }`}
      >
        <span className="block overflow-hidden rounded-xl border border-line bg-sheet dark:border-field shadow-[0_14px_36px_-10px_#1d151159]">
          {card}
        </span>
      </span>
    </a>
  );
}
