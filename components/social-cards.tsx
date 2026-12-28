import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Week } from "@/components/contributions";
import { Portrait } from "@/components/portrait";
import { toWeeks } from "@/lib/activity";
import { getActivity } from "@/lib/api/github";
import { facts } from "@/lib/content/profile";
import { site, type profiles } from "@/lib/site";
import cover from "@/public/profile/cover.jpg";
import xCover from "@/public/social/x-cover.jpg";
import xPhoto from "@/public/social/x-photo.jpg";

const WEEKS = 22;
const photo = "relative -mt-9 h-[60px] w-[60px] ring-[3px] ring-sheet";
const fact = (label: string) => facts.find((item) => item.label === label)?.value.split("\n")[0];

/** Only phrasing elements are used here, because each card sits inside its link. */
function Profile({
  image,
  face,
  name,
  handle,
  lines,
}: {
  image: StaticImageData;
  face: ReactNode;
  name: string;
  handle: string;
  lines: (string | undefined)[];
}) {
  return (
    <>
      <Image src={image} alt="" sizes="288px" className="h-[84px] w-full object-cover" />
      <span className="block px-3.5 pb-3.5">
        {face}
        <span className="mt-1.5 block text-base font-semibold leading-tight">{name}</span>
        <span className="block text-[13px] text-muted">{handle}</span>
        {lines.map((line) => (
          <span key={line} className="mt-1 block text-[13px] leading-snug">
            {line}
          </span>
        ))}
      </span>
    </>
  );
}

async function GitHub() {
  const activity = await getActivity();

  return (
    <span className="block p-3.5">
      <span className="flex items-center gap-2.5">
        <Portrait crop="face" className="h-11 w-11" />
        <span>
          <span className="block text-base font-semibold leading-tight">{site.name}</span>
          <span className="block text-[13px] text-muted">@{site.githubUser}</span>
        </span>
      </span>
      {activity && (
        <>
          <span className="mt-3 flex gap-[2.5px]">
            {toWeeks(activity.contributions)
              .slice(-WEEKS)
              .map((days, i) => (
                <Week key={i} days={days} className="flex" />
              ))}
          </span>
          <span className="mt-2 block text-[13px] text-muted">
            {activity.total.lastYear.toLocaleString("en")} contributions in the last year
          </span>
        </>
      )}
    </span>
  );
}

function Email() {
  const row = "block border-b border-line px-3.5 py-2";

  return (
    <span className="block text-[13px]">
      <span className="block bg-raise px-3.5 py-2 font-semibold">New message</span>
      <span className={row}>
        <span className="text-muted">To</span> {site.email}
      </span>
      <span className={row}>
        <span className="text-muted">Subject</span> A role or a project
      </span>
      <span className="block px-3.5 pb-5 pt-2.5 text-muted">I reply within a day.</span>
    </span>
  );
}

export const cards: Record<(typeof profiles)[number]["label"], ReactNode> = {
  GitHub: <GitHub />,
  LinkedIn: (
    <Profile
      image={cover}
      face={<Portrait crop="shoulders" className={photo} />}
      name={site.name}
      handle="in/anderson-mwangi"
      lines={[fact("Currently"), fact("Education")]}
    />
  ),
  X: (
    <Profile
      image={xCover}
      face={<Image src={xPhoto} alt="" sizes="60px" className={`rounded-full ${photo}`} />}
      name="Andy.dev"
      handle="@andymwangii"
      lines={["Fullstack dev", fact("Based")]}
    />
  ),
  Email: <Email />,
};
