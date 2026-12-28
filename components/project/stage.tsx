"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import type { Scene } from "@/lib/content/projects";

/** Where a device stands by its place in the ring: front, right, then left. Any others wait behind the front one. */
const FRONT = "translate3d(0, 0, 6cqw)";
const RIGHT = "translate3d(var(--side), 0, -8cqw) rotateY(-24deg)";
const LEFT = "translate3d(calc(var(--side) * -1), 0, -8cqw) rotateY(24deg)";
const BEHIND = "translate3d(0, 0, -30cqw)";

const REST = { x: -4, y: -10 };
/** Laptop keys: five rows of fourteen, with the gaps drawn in the colour of the base. */
const KEYS =
  "repeating-linear-gradient(90deg, transparent 0 6%, #868b98 6% 7.143%), repeating-linear-gradient(transparent 0 16%, #868b98 16% 20%), #1b1f2a";
const LAYERS = [1, 2, 3, 4, 5];

function place(index: number, front: number, count: number) {
  const turn = (index - front + count) % count;
  if (turn === 0) return FRONT;
  if (turn === 1) return RIGHT;
  return turn === count - 1 ? LEFT : BEHIND;
}

/** Project screens on 3D devices. Moving the mouse or dragging tilts them, and selecting one brings it forward. */
export function Stage({ scene, eager }: { scene: Scene; eager?: boolean }) {
  const [front, setFront] = useState(0);
  const turntable = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  const { devices } = scene;

  const tilt = (x: number, y: number) => {
    turntable.current?.style.setProperty("transform", `rotateX(${x}deg) rotateY(${y}deg)`);
  };
  const rest = () => {
    drag.current = null;
    tilt(REST.x, REST.y);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    if (event.pointerType === "mouse") {
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      tilt(y * -16, x * 36);
    } else if (drag.current !== null) {
      const moved = (event.clientX - drag.current) / box.width;
      tilt(REST.x, Math.max(-32, Math.min(32, REST.y + moved * 70)));
    }
  };

  return (
    <figure>
      <div
        className="relative aspect-square touch-pan-y select-none overflow-hidden rounded-[9px] [--side:27cqw] [container-type:inline-size] md:aspect-[1.75] md:[--side:29cqw]"
        style={{ background: scene.background }}
        onPointerDown={(event) => {
          drag.current = event.clientX;
        }}
        onPointerMove={onPointerMove}
        onPointerUp={(event) => {
          if (event.pointerType !== "mouse") rest();
        }}
        onPointerCancel={rest}
        onPointerLeave={rest}
      >
        <div className="absolute inset-0 [perspective:130cqw]">
          {/* Its flat plane stands in front of the side devices, so only the buttons take clicks. */}
          <div
            ref={turntable}
            className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out [transform-style:preserve-3d]"
            style={{ transform: `rotateX(${REST.x}deg) rotateY(${REST.y}deg)` }}
          >
            {devices.map(({ kind, image, alt, caption }, i) => {
              const laptop = kind === "laptop";
              const position = place(i, front, devices.length);
              const shape = laptop ? "rounded-[1.6cqw]" : "rounded-[7cqw] md:rounded-[4.2cqw]";
              return (
                <div
                  key={caption}
                  className={`absolute inset-x-0 top-0 m-auto h-fit transition-[transform,opacity] duration-500 [transform-style:preserve-3d] ${laptop ? "bottom-[13cqw] w-[70cqw] md:bottom-[10cqw] md:w-[60cqw]" : "bottom-0 w-[40cqw] md:w-[25cqw]"} ${position === BEHIND ? "opacity-0" : ""}`}
                  // A laptop at the side stands further back, so its base stays clear of the front device.
                  style={{ transform: laptop && position !== FRONT ? `translateZ(-34cqw) ${position}` : position }}
                >
                  {/* Stacked copies of the outline give the device its thickness. */}
                  {LAYERS.map((layer) => (
                    <span
                      key={layer}
                      aria-hidden="true"
                      className={`absolute inset-0 bg-[#3b3f4a] ${shape}`}
                      style={{ transform: `translateZ(${layer * -0.35}cqw)` }}
                    />
                  ))}
                  <div className={`relative bg-[#10131c] p-[1cqw] md:p-[0.6cqw] ${shape}`}>
                    <Image
                      src={image}
                      alt={alt}
                      sizes={laptop ? "(min-width: 768px) 480px, 76vw" : "(min-width: 768px) 200px, 42vw"}
                      quality={85}
                      loading={eager ? "eager" : "lazy"}
                      draggable={false}
                      placeholder="blur"
                      className={`h-auto w-full ${laptop ? "rounded-[0.8cqw]" : "rounded-[6cqw] md:rounded-[3.6cqw]"}`}
                    />
                  </div>
                  {laptop && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-full flex h-[32cqw] w-full origin-top flex-col items-center justify-between rounded-b-[1.6cqw] bg-gradient-to-b from-[#7b808d] to-[#a3a8b4] py-[2cqw] md:h-[25cqw]"
                      style={{ transform: "rotateX(72deg)" }}
                    >
                      <span className="h-[52%] w-[88%] rounded-[0.6cqw]" style={{ background: KEYS }} />
                      <span className="h-[32%] w-[34%] rounded-[0.6cqw] bg-[#8d929f]" />
                    </span>
                  )}
                  <button
                    type="button"
                    aria-label={`Show ${caption}`}
                    aria-pressed={i === front}
                    tabIndex={position === BEHIND ? -1 : undefined}
                    onClick={() => setFront(i)}
                    className={`absolute inset-0 focus-visible:!outline-white ${position === BEHIND ? "" : "pointer-events-auto"} ${shape}`}
                    style={{ transform: "translateZ(0.1cqw)" }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <figcaption className="mt-1.5 flex flex-wrap justify-between gap-x-4 text-[13px] text-muted">
        <span aria-live="polite">{devices[front].caption}</span>
        <span>Move or drag to tilt. Select a screen to bring it forward.</span>
      </figcaption>
    </figure>
  );
}
