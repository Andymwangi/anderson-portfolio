"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/icons";
import classOf2025 from "@/public/profile/class-of-2025.jpg";
import graduationDay from "@/public/profile/graduation-day.jpg";
import portrait from "@/public/profile/portrait-bw.jpg";

const photos = [
  {
    image: classOf2025,
    alt: "Anderson in a graduation gown with a class of 2025 JKUAT stole",
    caption: "Class of 2025, JKUAT",
    position: "50% 0",
  },
  { image: graduationDay, alt: "Anderson on graduation day", caption: "Graduation day", position: "50% 40%" },
  { image: portrait, alt: "Portrait of Anderson", caption: "Portrait", position: "50% 20%" },
];

/** Where a card rests by depth: front, middle, back. */
const resting = ["rotate(-2deg)", "translate(14px, 2px) rotate(6deg)", "translate(-12px, 3px) rotate(-9deg)"];
const SWIPE = 40;
const SHOW_FOR = 4000;

export function PhotoStack({ children }: { children: ReactNode }) {
  const [front, setFront] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const start = useRef<number | null>(null);
  const step = (by: number) => setFront((current) => (current + by + photos.length) % photos.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  // Starts again with each photo, so one reached by swiping gets its full time.
  useEffect(() => {
    if (!playing || hovered) return;
    const timer = setTimeout(() => setFront((current) => (current + 1) % photos.length), SHOW_FOR);
    return () => clearTimeout(timer);
  }, [front, playing, hovered]);

  return (
    <div className="mt-4 flex flex-col gap-[18px] md:flex-row md:items-center md:gap-9">
      <div
        className="relative h-[318px] w-full shrink-0 touch-pan-y select-none md:w-[300px]"
        onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={(event) => {
          start.current = event.clientX;
        }}
        onPointerUp={(event) => {
          const moved = start.current === null ? 0 : event.clientX - start.current;
          start.current = null;
          if (Math.abs(moved) >= SWIPE) step(moved < 0 ? 1 : -1);
        }}
        onPointerCancel={() => {
          start.current = null;
        }}
      >
        {photos.map(({ image, alt, caption, position }, i) => {
          const depth = (i - front + photos.length) % photos.length;
          return (
            <figure
              key={caption}
              aria-hidden={depth > 0}
              style={{ transform: resting[depth], zIndex: photos.length - depth }}
              className="absolute left-1/2 top-5 -ml-[108px] h-[278px] w-[216px] rounded-[3px] bg-[#FBFCFC] p-2.5 shadow-[0_3px_10px_#2A1B1433] transition-transform duration-300"
            >
              <Image
                src={image}
                alt={alt}
                sizes="240px"
                draggable={false}
                className="h-[220px] w-[196px] object-cover"
                style={{ objectPosition: position }}
              />
              <figcaption
                className={`mt-2.5 text-sm font-medium text-[#2A1B14] transition-opacity ${depth ? "opacity-0" : ""}`}
              >
                {caption}
              </figcaption>
            </figure>
          );
        })}
      </div>
      <div className="space-y-[5px]">
        {children}
        <div className="flex items-center gap-2 pt-3">
          <button
            type="button"
            aria-label={playing ? "Pause photos" : "Play photos"}
            onClick={() => setPlaying((value) => !value)}
            className="btn btn-round"
          >
            <Icon name={playing ? "pause" : "play"} size={18} />
          </button>
          <p aria-live={playing ? "off" : "polite"} className="text-sm text-muted">
            Photo {front + 1} of {photos.length}
          </p>
        </div>
      </div>
    </div>
  );
}
