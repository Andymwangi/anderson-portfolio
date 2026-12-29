import type { ReactNode } from "react";
import { Ocean } from "@/components/ocean";
import { Savanna } from "@/components/savanna";
import { SceneSwitch } from "@/components/scene-switch";
import { SignalNotice } from "@/components/signal";

/** The centred panel every page sits on. It fills the screen on phones. */
export function Sheet({ children }: { children: ReactNode }) {
  return (
    <>
      <Savanna />
      <Ocean />
      <div className="relative mx-auto max-w-[816px] bg-sheet md:mb-20 md:mt-5 md:rounded-[14px]">
        <div className="overflow-hidden md:rounded-t-[14px]">
          <SignalNotice />
        </div>
        {children}
      </div>
      <SceneSwitch />
    </>
  );
}
