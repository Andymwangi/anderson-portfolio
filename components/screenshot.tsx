import Image from "next/image";
import type { Shot } from "@/lib/content/projects";

/** A screenshot at the shared shape: full width, starting from its top edge. */
export function Screenshot({ shot, sizes, eager }: { shot: Shot; sizes: string; eager?: boolean }) {
  return (
    <Image
      src={shot.image}
      alt={shot.alt}
      sizes={sizes}
      quality={85}
      loading={eager ? "eager" : "lazy"}
      placeholder="blur"
      className="h-full w-full object-cover object-top"
      style={shot.zoom ? { transform: `scale(${shot.zoom})`, transformOrigin: "top" } : undefined}
    />
  );
}
