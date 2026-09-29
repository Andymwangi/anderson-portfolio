"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ProjectImage } from "@/lib/project-types";

const SWIPE_THRESHOLD_PX = 48;

/**
 * Full-screen screenshot viewer.
 *
 * Built on the native <dialog> in modal mode, so the browser supplies the
 * focus trap, the inert page behind it and Esc to close. The active slide is
 * owned by the caller, so closing the viewer leaves the card on the slide the
 * reader last looked at.
 */
export function ProjectLightbox({
  open,
  onClose,
  images,
  active,
  onNavigate,
  label,
}: {
  open: boolean;
  onClose: () => void;
  images: ProjectImage[];
  active: number;
  onNavigate: (next: number) => void;
  /** Project title, shown in the header and used for the dialog's name. */
  label: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const count = images.length;
  const current = images[active] ?? images[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // The modal dialog makes the page inert but does not stop it scrolling.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (count < 2) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onNavigate(active - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      onNavigate(active + 1);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${label} screenshots`}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        // A click on the dialog itself, not its content, is a click on the backdrop area.
        if (event.target === event.currentTarget) onClose();
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        touchStartX.current = null;
        if (start == null || count < 2) return;
        const dx = event.changedTouches[0].clientX - start;
        if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
        onNavigate(dx < 0 ? active + 1 : active - 1);
      }}
      className={cn(
        "m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white",
        "backdrop:bg-black/90"
      )}
    >
      {open ? (
        <div
          className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto] gap-3 p-4 md:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="caption min-w-0 truncate text-neutral-300">{label}</p>
            <LightboxButton onClick={onClose} label="Close screenshot viewer">
              Close
            </LightboxButton>
          </div>

          <div
            className="relative"
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              quality={85}
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            {count > 1 ? (
              <LightboxButton onClick={() => onNavigate(active - 1)} label="Previous screenshot">
                <span aria-hidden>&larr;</span>
              </LightboxButton>
            ) : (
              <span />
            )}
            <p className="caption min-w-0 text-center text-neutral-300" aria-live="polite">
              {current.caption ? `${current.caption} · ` : ""}
              {active + 1} / {count}
            </p>
            {count > 1 ? (
              <LightboxButton onClick={() => onNavigate(active + 1)} label="Next screenshot">
                <span aria-hidden>&rarr;</span>
              </LightboxButton>
            ) : (
              <span />
            )}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

function LightboxButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "mono-label shrink-0 border border-neutral-600 px-3 py-2 text-white transition-colors duration-200",
        "hover:border-brick-bright hover:text-brick-bright",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-bright"
      )}
    >
      {children}
    </button>
  );
}
