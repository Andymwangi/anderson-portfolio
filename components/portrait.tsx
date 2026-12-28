import Image from "next/image";
import photo from "@/public/profile/portrait.jpg";

/** The square to show, as fractions of the photo's width. */
const crops = {
  shoulders: { left: 82 / 1024, top: 60 / 1024, size: 860 / 1024 },
  face: { left: 192 / 1024, top: 75 / 1024, size: 640 / 1024 },
};

export function Portrait({ crop, className }: { crop: keyof typeof crops; className: string }) {
  const { left, top, size } = crops[crop];

  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full ${className}`}>
      <Image
        src={photo}
        alt={crop === "shoulders" ? "Illustrated 3D portrait of Anderson Mwangi in glasses and a brown jumper" : ""}
        sizes="200px"
        loading="eager"
        className="absolute h-auto max-w-none"
        style={{ width: `${100 / size}%`, left: `${(-left / size) * 100}%`, top: `${(-top / size) * 100}%` }}
      />
    </span>
  );
}
