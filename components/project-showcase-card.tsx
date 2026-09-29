"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { getLiveHost, getProjectSlides, type Project } from "@/lib/project-types";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCarousel } from "@/components/ui/project-carousel";
import { ProjectClientLine } from "@/components/project-client-line";

function isRealLink(url: string | null | undefined) {
  return Boolean(url && url !== "#");
}

/** Rendered width of the frame: full column below lg, 7 of 12 columns of the 72rem container above. */
const FRAME_SIZES = "(max-width: 1024px) 100vw, 672px";

export function ProjectShowcaseCard({ project, index }: { project: Project; index: number }) {
  const imageLeft = index % 2 === 0;
  const hasLive = isRealLink(project.link);
  const hasSource = isRealLink(project.githubLink);

  return (
    <Reveal
      as="article"
      id={`project-${project.id}`}
      className="hairline grid scroll-mt-28 grid-cols-1 items-start gap-8 py-12 md:py-16 lg:grid-cols-12 lg:gap-14"
    >
      {/* Pinned below the fixed navbar while the text column scrolls past it. */}
      <div className={cn("min-w-0 lg:sticky lg:top-28 lg:col-span-7", imageLeft ? "lg:order-1" : "lg:order-2")}>
        <ProjectCarousel
          images={getProjectSlides(project)}
          label={project.title}
          barLabel={getLiveHost(project.link) ?? project.client}
          sizes={FRAME_SIZES}
          priority={index === 0}
        />
      </div>

      <div className={cn("flex min-w-0 flex-col lg:col-span-5", imageLeft ? "lg:order-2" : "lg:order-1")}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="caption">
            {String(index + 1).padStart(2, "0")} &middot; {project.category}
          </p>
          <span className="caption text-brick-bright">{project.status}</span>
        </div>

        <h3 className="display-md mt-5">{project.title}</h3>
        <ProjectClientLine client={project.client} />
        <p className="prose-copy mt-5">{project.des}</p>

        <ProjectBrief challenge={project.challenge} solution={project.solution} />

        <ul className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        {hasLive || hasSource ? (
          <div className="mt-8 flex flex-wrap items-center gap-6">
            {hasLive ? (
              <a
                href={project.link as string}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link mono-label"
              >
                Live site
                <span aria-hidden>&#8599;</span>
              </a>
            ) : null}
            {hasSource ? (
              <a
                href={project.githubLink as string}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link mono-label text-ink-muted"
              >
                Source
                <span aria-hidden>&#8599;</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}

/**
 * Problem and Approach, clamped to four lines each until the reader expands
 * them. The toggle only appears when the clamp actually hides text.
 */
function ProjectBrief({ challenge, solution }: { challenge: string; solution: string }) {
  const id = useId();
  const listRef = useRef<HTMLDListElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list || expanded) return;

    const measure = () => {
      const clamped = Array.from(list.querySelectorAll("dd"));
      setOverflowing(clamped.some((dd) => dd.scrollHeight > dd.clientHeight + 1));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [expanded]);

  const clamp = expanded ? "" : "line-clamp-4";

  return (
    <div className="mt-8 flex flex-col">
      <dl ref={listRef} id={id} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-1">
        <div>
          <dt className="eyebrow mb-2">Problem</dt>
          <dd className={cn("text-[15px] leading-relaxed text-ink-secondary", clamp)}>{challenge}</dd>
        </div>
        <div>
          <dt className="eyebrow mb-2">Approach</dt>
          <dd className={cn("text-[15px] leading-relaxed text-ink-secondary", clamp)}>{solution}</dd>
        </div>
      </dl>

      {overflowing || expanded ? (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded((value) => !value)}
          className="text-link mono-label mt-4 w-fit"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      ) : null}
    </div>
  );
}
