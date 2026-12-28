"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/icons";
import type { Scene } from "@/lib/content/projects";

/** One screen, flat and large enough to read. It scrolls when it is bigger than the window. */
export function FullView({ device, onClose }: { device: Scene["devices"][number]; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { kind, image, alt, caption } = device;
  const laptop = kind === "laptop";

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={caption}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      className="m-auto max-h-[94dvh] max-w-[96vw] overflow-hidden rounded-xl bg-sheet text-ink backdrop:bg-[#1D1511D9] open:flex open:flex-col"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line py-2 pl-4 pr-2">
        <p className="font-medium">{caption}</p>
        <button
          type="button"
          aria-label="Close full size"
          onClick={() => dialog.current?.close()}
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted -outline-offset-2 hover:bg-raise hover:text-ink"
        >
          <Icon name="close-circle" size={24} />
        </button>
      </div>
      <div className="overflow-auto overscroll-contain">
        <Image
          src={image}
          alt={alt}
          quality={85}
          sizes={laptop ? "(min-width: 768px) min(96vw, 1400px), 900px" : "430px"}
          placeholder="blur"
          className={`h-auto max-w-none ${laptop ? "w-[900px] md:w-[min(96vw,1400px,calc((94dvh-54px)*1.6))]" : "w-[min(96vw,430px)]"}`}
        />
      </div>
    </dialog>
  );
}
