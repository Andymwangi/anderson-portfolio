import Image from "next/image";
import photo from "@/public/profile/portrait.jpg";

/** The square to show, as fractions of the photo's width. */
const crops = {
  shoulders: { left: 180 / 733, top: 66 / 733, size: 530 / 733 },
  face: { left: 263 / 733, top: 78 / 733, size: 364 / 733 },
};

export function Portrait({ crop, className }: { crop: keyof typeof crops; className: string }) {
  const { left, top, size } = crops[crop];

  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full ${className}`}>
      <Image
        src={photo}
        alt={crop === "shoulders" ? "Anderson Mwangi in a dark suit and glasses" : ""}
        sizes="200px"
        loading="eager"
        className="absolute h-auto max-w-none"
        style={{ width: `${100 / size}%`, left: `${(-left / size) * 100}%`, top: `${(-top / size) * 100}%` }}
      />
    </span>
  );
}
