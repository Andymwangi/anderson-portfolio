"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/** A dialog over the page behind it. Closing goes back in history, so the address and scroll position return. */
export function ProjectWindow({ name, wide, phone }: { name: string; wide: ReactNode; phone: ReactNode }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={name}
      onClose={(event) => {
        // A full size screen opened from here also reports its closing to this window.
        if (event.target === event.currentTarget) router.back();
      }}
      onClick={(event) => {
        const target = event.target as HTMLElement;
        if (target === event.currentTarget || target.closest("[data-close]")) dialog.current?.close();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-sheet text-ink backdrop:bg-[#1D1511B3] backdrop:backdrop-blur-[6px] md:m-auto md:h-fit md:max-h-[min(88vh,820px)] md:w-[720px] md:rounded-xl"
    >
      <div className="hidden md:block">{wide}</div>
      <div className="md:hidden">{phone}</div>
    </dialog>
  );
}
