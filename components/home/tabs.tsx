"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { sections, sectionsFrom, type SectionId } from "@/lib/site";

/** The last section to reach the tab bar, or the final one at the end of the page. */
function currentSection(order: SectionId[], bar: HTMLElement): SectionId {
  const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atEnd) return order[order.length - 1];
  const line = bar.getBoundingClientRect().bottom + 8;
  const reached = order.filter((id) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    return top !== undefined && top <= line;
  });
  return reached.at(-1) ?? order[0];
}

/** The tab bar and the sections under it. Choosing a tab moves its section up to the bar, and the rest follow it. */
export function Tabs({ content }: { content: Record<SectionId, ReactNode> }) {
  const [order, setOrder] = useState(() => sectionsFrom(sections[0].id));
  const [active, setActive] = useState<SectionId>(sections[0].id);
  const [showButton, setShowButton] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const body = useRef<HTMLDivElement>(null);

  function bringUp(event: MouseEvent, id: SectionId) {
    // Leaves opening in a new tab or window to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    flushSync(() => {
      setOrder(sectionsFrom(id));
      setActive(id);
    });
    window.history.replaceState(null, "", `#${id}`);
    if (!bar.current || !body.current) return;

    // Part way down the page the bar is stuck to the top, so the page is lined up behind it and the bar stays put.
    const { bottom } = bar.current.getBoundingClientRect();
    const hidden = body.current.getBoundingClientRect().top - bottom;
    if (hidden < 0) window.scrollBy({ top: hidden, behavior: "instant" });
    // At the top of the page the bar can sit low. It rises only as far as the middle, to leave room to read.
    else if (bottom > window.innerHeight / 2) window.scrollBy({ top: bottom - window.innerHeight / 2 });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    body.current.animate({ opacity: [0, 1], translate: ["0 8px", "0 0"] }, { duration: 260, easing: "ease-out" });
  }

  useEffect(() => {
    const update = () => bar.current && setActive(currentSection(order, bar.current));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [order]);

  useEffect(() => {
    const tab = list.current?.querySelector<HTMLElement>("[aria-current]");
    if (tab && list.current) list.current.scrollTo({ left: tab.offsetLeft - 60, behavior: "smooth" });
  }, [active]);

  // The introduction and the contact section have their own button. This one fills in between them.
  useEffect(() => {
    const inView = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) inView.add(target);
          else inView.delete(target);
        }
        setShowButton(inView.size === 0);
      },
      { threshold: 1 },
    );
    document.querySelectorAll("[data-contact-button]").forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav
        ref={bar}
        aria-label="Sections"
        className="sticky top-0 z-10 flex items-center border-y border-line bg-sheet"
      >
        <ul
          ref={list}
          className="relative flex min-w-0 flex-1 gap-[22px] overflow-x-auto px-[18px] [scrollbar-width:none] md:gap-[30px] md:px-7 [&::-webkit-scrollbar]:hidden"
        >
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(event) => bringUp(event, id)}
                aria-current={active === id ? "location" : undefined}
                className="flex h-[46px] items-center whitespace-nowrap border-b-2 border-transparent text-muted -outline-offset-2 transition-colors hover:text-ink aria-[current]:border-accent aria-[current]:font-semibold aria-[current]:text-ink"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        {showButton && (
          <Link href="/contact" className="btn btn-fill mx-2.5 !h-8 md:mr-7">
            Contact me
          </Link>
        )}
      </nav>
      <div ref={body} className="[overflow-anchor:none] [&>:first-child]:border-t-0">
        {order.map((id) => (
          <Fragment key={id}>{content[id]}</Fragment>
        ))}
      </div>
    </>
  );
}
