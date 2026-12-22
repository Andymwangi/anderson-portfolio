"use client";

import { useEffect, useRef, useState } from "react";
import { sections } from "@/lib/site";

/** The last section whose top has passed a third of the screen, or the final one at the end of the page. */
function currentSection(): string | null {
  const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atEnd) return sections[sections.length - 1].id;
  const line = window.innerHeight / 3;
  const passed = sections.filter(({ id }) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    return top !== undefined && top < line;
  });
  return passed.at(-1)?.id ?? null;
}

export function Tabs() {
  const [active, setActive] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const update = () => setActive(currentSection());
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const tab = list.current?.querySelector<HTMLElement>("[aria-current]");
    if (tab && list.current) list.current.scrollTo({ left: tab.offsetLeft - 60, behavior: "smooth" });
  }, [active]);

  const shown = active ?? sections[0].id;

  return (
    <nav aria-label="Sections" className="sticky top-0 z-10 border-y border-line bg-sheet">
      <ul
        ref={list}
        className="relative flex gap-[22px] overflow-x-auto px-[18px] [scrollbar-width:none] md:gap-[30px] md:px-7 [&::-webkit-scrollbar]:hidden"
      >
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={shown === id ? "location" : undefined}
              className="flex h-[46px] items-center whitespace-nowrap border-b-2 border-transparent text-muted -outline-offset-2 transition-colors hover:text-ink aria-[current]:border-accent aria-[current]:font-semibold aria-[current]:text-ink"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
