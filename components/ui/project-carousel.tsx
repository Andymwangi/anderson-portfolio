"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ProjectImage } from "@/lib/project-types";
import { ProjectFrame } from "@/components/ui/project-frame";
import { ProjectLightbox } from "@/components/ui/project-lightbox";

const SWIPE_THRESHOLD_PX = 48;

/**
 * Screenshot set for a project, shown whole inside a ProjectFrame.
 *
 * Works for one slide or many. With several, advance is manual only - arrows,
 * dots, keyboard and swipe. Several of these sit on the projects page at once,
 * so nothing auto-plays; the page stays still until the reader asks it to move.
 * Clicking the stage, pressing Enter on it, or using Expand opens the slide in
 * the full-screen viewer.
 */
export function ProjectCarousel({
  images,
  label,
  barLabel,
  sizes,
  className,
  priority = false,
}: {
  images: ProjectImage[];
  /** Project title, used to label the controls for screen readers. */
  label: string;
  /** Text for the frame bar: the live domain, or the client. */
  barLabel: string;
  /** `sizes` for the slide images, matching the width the frame renders at. */
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const count = images.length;

  const go = useCallback(
    (next: number) => setActive((next + count) % count),
    [count]
  );

  // Clamp if the slide set ever shrinks beneath us.
  useEffect(() => {
    setActive((i) => (i < count ? i : 0));
  }, [count]);

  if (count === 0) return null;

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setViewerOpen(true);
    } else if (count > 1 && event.key === "ArrowLeft") {
      event.preventDefault();
      go(active - 1);
    } else if (count > 1 && event.key === "ArrowRight") {
      event.preventDefault();
      go(active + 1);
    }
  };

  const current = images[active] ?? images[0];

  return (
    <figure className={cn("flex flex-col", className)}>
      <ProjectFrame
        barLabel={barLabel}
        expandLabel={`View ${label} screenshots full size`}
        onExpand={() => setViewerOpen(true)}
        stageProps={{
          role: "group",
          "aria-roledescription": count > 1 ? "carousel" : undefined,
          "aria-label": `${label} screenshots. Press Enter to view full size.`,
          tabIndex: 0,
          onKeyDown,
          onTouchStart: (e) => {
            touchStartX.current = e.touches[0].clientX;
          },
          onTouchEnd: (e) => {
            const start = touchStartX.current;
            touchStartX.current = null;
            if (start == null || count < 2) return;
            const dx = e.changedTouches[0].clientX - start;
            if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
            go(dx < 0 ? active + 1 : active - 1);
          },
        }}
      >
        {images.map((image, index) => (
          <motion.div
            key={image.src}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: active === index ? 1 : 0 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
            }
            style={{ zIndex: active === index ? 1 : 0 }}
            aria-hidden={active !== index}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              quality={85}
              className="object-contain"
              sizes={sizes}
              priority={priority && index === 0}
            />
          </motion.div>
        ))}

        {count > 1 ? (
          <p className="sr-only" aria-live="polite">
            {`Screenshot ${active + 1} of ${count}: ${current.caption}`}
          </p>
        ) : null}
      </ProjectFrame>

      {current.caption || count > 1 ? (
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <span className="caption min-w-0">{current.caption}</span>

          {count > 1 ? (
            <div className="flex shrink-0 items-center gap-2.5">
              <CarouselArrow
                direction="prev"
                label={`Previous screenshot of ${label}`}
                onClick={() => go(active - 1)}
              />
              <span className="flex items-center">
                {images.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    aria-label={`Show screenshot ${index + 1} of ${count}: ${image.caption}`}
                    aria-current={active === index ? "true" : undefined}
                    onClick={() => go(index)}
                    className="group/dot flex h-9 w-7 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-bright"
                  >
                    <span
                      className={cn(
                        "block h-0.5 transition-all duration-300",
                        active === index
                          ? "w-6 bg-brick-bright"
                          : "w-3 bg-line group-hover/dot:bg-ink-muted"
                      )}
                    />
                  </button>
                ))}
              </span>
              <CarouselArrow
                direction="next"
                label={`Next screenshot of ${label}`}
                onClick={() => go(active + 1)}
              />
              <span aria-hidden className="caption min-w-[2.75rem] text-right tabular-nums">
                {active + 1} / {count}
              </span>
            </div>
          ) : null}
        </figcaption>
      ) : null}

      <ProjectLightbox
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
        images={images}
        active={active}
        onNavigate={go}
        label={label}
      />
    </figure>
  );
}

function CarouselArrow({
  direction,
  label,
  onClick,
}: {
  direction: "prev" | "next";
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "flex h-9 w-9 items-center justify-center border border-line bg-canvas text-ink",
        "transition-colors duration-200 hover:border-brick-bright hover:text-brick-bright",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-bright"
      )}
    >
      <span aria-hidden className="text-sm leading-none">
        {direction === "prev" ? "←" : "→"}
      </span>
    </button>
  );
}
