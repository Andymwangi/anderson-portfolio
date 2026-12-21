"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { ImpactFigures } from "@/components/impact-figures";
import { alsoBuilt, projects } from "@/lib/content/projects";
import { cn } from "@/lib/utils";

/**
 * One set of buttons and panels for both layouts: an accordion on small
 * screens, and a list beside the open project from `lg` up, where the panels
 * share the second grid column and one is always open.
 */
export function Work() {
  const [open, setOpen] = useState<string | null>(projects[0].slug);

  const toggle = (slug: string) => {
    const sideBySide = window.matchMedia("(min-width: 1024px)").matches;
    setOpen((current) => (current === slug && !sideBySide ? null : slug));
  };

  return (
    <section id="work" aria-labelledby="work-heading" className="shell py-16 lg:py-28">
      <h2 id="work-heading" className="text-[44px] leading-tight tracking-[-0.02em] lg:text-[60px]">
        Work
      </h2>

      <div
        className="mt-7 lg:mt-14 lg:grid lg:grid-cols-[minmax(0,500fr)_minmax(0,708fr)] lg:gap-x-[72px]"
        style={{ gridTemplateRows: `repeat(${projects.length}, auto) 1fr` }}
      >
        {projects.map((project, index) => {
          const isOpen = open === project.slug;
          const isFallback = open === null && index === 0;
          return (
            <Fragment key={project.slug}>
              <h3
                className={cn(
                  "lg:col-start-1",
                  !isOpen && "border-b border-line",
                  isOpen && "lg:border-b-2 lg:border-accent",
                )}
                style={{ gridRow: index + 1 }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${project.slug}`}
                  onClick={() => toggle(project.slug)}
                  className={cn(
                    "group flex w-full items-center justify-between gap-4 py-[18px] text-left lg:py-[22px]",
                    index === 0 && "pt-0 lg:pt-0",
                  )}
                >
                  <span className="flex flex-col gap-1">
                    <span
                      className={cn(
                        "font-display text-[26px] leading-tight transition-colors group-hover:text-accent lg:text-[30px]",
                        isOpen && "text-accent",
                      )}
                    >
                      {project.name}
                    </span>
                    <span className="font-sans text-base text-muted">{project.tagline}</span>
                  </span>
                  <span className="hidden shrink-0 items-center gap-2 font-sans text-[15px] text-muted lg:flex">
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full border",
                        project.status === "Live" ? "border-bead-green bg-bead-green" : "border-muted",
                      )}
                    />
                    {project.status}
                  </span>
                  <Icon
                    name={isOpen ? "minus" : "plus"}
                    size={24}
                    className={cn("shrink-0 lg:hidden", isOpen && "text-accent")}
                  />
                </button>
              </h3>

              <div
                id={`panel-${project.slug}`}
                className={cn(
                  "flex-col gap-[18px] border-b-2 border-accent pb-7 lg:col-start-2 lg:gap-7 lg:border-0 lg:pb-0",
                  isOpen ? "flex" : isFallback ? "hidden lg:flex" : "hidden",
                )}
                style={{ gridRow: `1 / span ${projects.length + 1}` }}
              >
                <div className="relative aspect-[354/163] overflow-hidden rounded bg-surface">
                  <Image
                    src={project.screenshot.src}
                    alt={project.screenshot.alt}
                    fill
                    quality={85}
                    sizes="(min-width: 1024px) 708px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <p className="text-lg lg:font-display lg:text-2xl lg:leading-[1.4]">{project.summary}</p>
                {project.impact ? <ImpactFigures impact={project.impact} /> : null}
                <dl className="hidden gap-10 lg:flex">
                  <div className="flex-1">
                    <dt className="text-[15px] text-muted">For</dt>
                    <dd className="mt-1 text-[17px]">{project.client}</dd>
                  </div>
                  <div className="flex-1">
                    <dt className="text-[15px] text-muted">Built with</dt>
                    <dd className="mt-1 text-[17px]">{project.builtWith.join(", ")}</dd>
                  </div>
                </dl>
                <div className="flex flex-wrap items-center gap-x-7 gap-y-4 text-[17px]">
                  <Link
                    href={`/work/${project.slug}`}
                    className="rounded bg-field px-6 py-3.5 font-semibold text-on-field transition-opacity hover:opacity-90"
                  >
                    Read the case study
                    <span className="sr-only">: {project.name}</span>
                  </Link>
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 border-b border-muted py-1.5 font-medium hover:border-accent hover:text-accent"
                    >
                      Visit the site
                      <Icon name="arrow-up-right" size={18} />
                    </a>
                  ) : null}
                </div>
              </div>
            </Fragment>
          );
        })}
      </div>

      <div className="mt-7 flex flex-col gap-2 lg:mt-14 lg:flex-row lg:gap-8 lg:text-[17px]">
        <h3 className="shrink-0 font-sans text-muted">Also built</h3>
        <p>{alsoBuilt.join(", ")}</p>
      </div>
    </section>
  );
}
