"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { FullView } from "@/components/project/full-view";
import { Laptop } from "@/components/project/laptop";
import type { Scene } from "@/lib/content/projects";

/** Where a device stands by its place in the ring: front, right, then left. Any others wait behind the front one, and one of two stands on the left. */
const FRONT = "translate3d(0, 0, 6cqw)";
const RIGHT = "translate3d(var(--side), 0, -8cqw) rotateY(-24deg)";
const LEFT = "translate3d(calc(var(--side) * -1), 0, -8cqw) rotateY(24deg)";
const BEHIND = "translate3d(0, 0, -30cqw)";

const REST = { x: -4, y: -10 };
const PHONE = "rounded-[6.2cqw] md:rounded-[3.8cqw]";
const LAYERS = [1, 2, 3, 4, 5];

function place(index: number, front: number, count: number) {
  const turn = (index - front + count) % count;
  if (turn === 0) return FRONT;
  if (turn === count - 1) return LEFT;
  return turn === 1 ? RIGHT : BEHIND;
}

/** Project screens on 3D devices. Moving the mouse or dragging tilts them, and selecting one brings it forward. */
export function Stage({ scene, eager }: { scene: Scene; eager?: boolean }) {
  const [front, setFront] = useState(0);
  const [full, setFull] = useState(false);
  const turntable = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  const dragged = useRef(false);
  const { devices } = scene;
  const laptopInFront = devices[front].kind === "laptop";

  const tilt = (x: number, y: number) => {
    turntable.current?.style.setProperty("transform", `rotateX(${x}deg) rotateY(${y}deg)`);
  };
  const rest = () => {
    drag.current = null;
    tilt(REST.x, REST.y);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current !== null && Math.abs(event.clientX - drag.current) > 8) dragged.current = true;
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
        className={`relative aspect-square touch-pan-y select-none overflow-hidden rounded-[9px] [container-type:inline-size] md:aspect-[1.75] ${laptopInFront ? "[--side:34cqw] md:[--side:40cqw]" : "[--side:27cqw] md:[--side:29cqw]"}`}
        style={{ background: scene.background }}
        onPointerDown={(event) => {
          drag.current = event.clientX;
          dragged.current = false;
        }}
        onPointerMove={onPointerMove}
        onPointerUp={(event) => {
          drag.current = null;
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
              // Laptops stand further back to leave room for the keyboard, and what is beside one stays behind its lid.
              const back = position === FRONT ? (laptop ? 16 : 0) : laptop ? (laptopInFront ? 52 : 44) : laptopInFront ? 24 : 0;
              // Drawn at twice the size and scaled back down, so the text stays crisp once it is tilted.
              const picture = (
                <div className="relative" style={{ aspectRatio: `${image.width} / ${image.height}` }}>
                  <Image
                    src={image}
                    alt={alt}
                    sizes={laptop ? "(min-width: 768px) 880px, 140vw" : "(min-width: 768px) 350px, 74vw"}
                    quality={85}
                    loading={eager ? "eager" : "lazy"}
                    draggable={false}
                    placeholder="blur"
                    className={`absolute left-0 top-0 h-[200%] w-[200%] max-w-none origin-top-left scale-50 will-change-transform ${laptop ? "rounded-[0.8cqw]" : "rounded-[10.8cqw] md:rounded-[6.6cqw]"}`}
                  />
                </div>
              );
              const control = (
                <button
                  type="button"
                  aria-label={i === front ? `Open ${caption} at full size` : `Show ${caption}`}
                  tabIndex={position === BEHIND ? -1 : undefined}
                  onClick={(event) => {
                    // Letting go of a drag is not a selection. Keyboard presses have no click count.
                    if (event.detail > 0 && dragged.current) return;
                    if (i === front) setFull(true);
                    else setFront(i);
                  }}
                  className={`absolute inset-0 focus-visible:!outline-white ${position === BEHIND ? "" : "pointer-events-auto"} ${laptop ? "rounded-t-[1.5cqw]" : PHONE}`}
                  style={{ transform: "translateZ(0.1cqw)" }}
                />
              );
              return (
                <div
                  key={caption}
                  className={`absolute inset-x-0 top-0 m-auto h-fit transition-[transform,opacity] duration-500 [transform-style:preserve-3d] ${laptop ? "bottom-[16cqw] w-[66cqw] md:bottom-[15cqw] md:w-[56cqw]" : "bottom-0 w-[37cqw] md:w-[22.5cqw]"} ${position === BEHIND ? "opacity-0" : ""}`}
                  style={{ transform: `translateZ(${-back}cqw) ${position}` }}
                >
                  {laptop ? (
                    <Laptop control={control}>{picture}</Laptop>
                  ) : (
                    <>
                      {/* Stacked copies of the outline give the phone its thickness. */}
                      {LAYERS.map((layer) => (
                        <span
                          key={layer}
                          aria-hidden="true"
                          className={`absolute inset-0 bg-[#3b3f4a] ${PHONE}`}
                          style={{ transform: `translateZ(${layer * -0.35}cqw)` }}
                        />
                      ))}
                      <div className={`relative bg-[#10131c] p-[0.9cqw] md:p-[0.55cqw] ${PHONE}`}>{picture}</div>
                      {control}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <figcaption className="mt-1.5 flex flex-wrap justify-between gap-x-4 text-[13px] text-muted">
        <span>
          <span aria-live="polite">{devices[front].caption}</span>
          {" · "}
          <button type="button" className="link" onClick={() => setFull(true)}>
            View full size
          </button>
        </span>
        <span>Move or drag to tilt.{devices.length > 1 && " Select a screen to bring it forward."}</span>
      </figcaption>
      {full && <FullView device={devices[front]} onClose={() => setFull(false)} />}
    </figure>
  );
}
