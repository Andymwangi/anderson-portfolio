import Image from "next/image";
import type { Shot } from "@/lib/content/projects";

/** A screenshot at the shared shape: full width, starting from its top edge. */
export function Screenshot({ shot, sizes }: { shot: Shot; sizes: string }) {
  return (
    <Image
      src={shot.image}
      alt={shot.alt}
      sizes={sizes}
      quality={85}
      placeholder="blur"
      className="h-full w-full object-cover object-top"
    />
  );
}
