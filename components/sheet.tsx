import type { ReactNode } from "react";
import { Hills } from "@/components/hills";
import { SignalNotice } from "@/components/signal";

/** The centred panel every page sits on. It fills the screen on phones. */
export function Sheet({ children }: { children: ReactNode }) {
  return (
    <>
      <Hills />
      <div className="relative mx-auto max-w-[816px] bg-sheet md:mb-20 md:mt-5 md:rounded-[14px]">
        <div className="overflow-hidden md:rounded-t-[14px]">
          <SignalNotice />
        </div>
        {children}
      </div>
    </>
  );
}
