"use client";

import { useState } from "react";
import { Screenshot } from "@/components/screenshot";
import type { Shot } from "@/lib/content/projects";

/** One large screenshot, with small ones under it to switch between when there are several. */
export function Gallery({ shots }: { shots: Shot[] }) {
  const [current, setCurrent] = useState(0);
  const shot = shots[current];

  return (
    <div>
      <div className="aspect-[2.32] overflow-hidden rounded-lg ring-1 ring-line">
        <Screenshot key={shot.image.src} shot={shot} sizes="676px" />
      </div>
      {shots.length > 1 && (
        <div className="mt-2 flex gap-2">
          {shots.map((item, i) => (
            <button
              key={item.image.src}
              type="button"
              aria-label={item.caption}
              aria-pressed={i === current}
              onClick={() => setCurrent(i)}
              className={`h-[45px] w-[104px] overflow-hidden rounded-[5px] ${i === current ? "ring-2 ring-accent" : "opacity-70 ring-1 ring-line hover:opacity-100"}`}
            >
              <Screenshot shot={{ ...item, alt: "" }} sizes="104px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
