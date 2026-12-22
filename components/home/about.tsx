import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { toWeeks } from "@/lib/activity";
import { getActivity } from "@/lib/api/github";
import { hobbies, strengths } from "@/lib/content/profile";
import { site } from "@/lib/site";

const levels = ["bg-raise", "bg-[var(--level-1)]", "bg-blue", "bg-[var(--level-3)]", "bg-accent"];
const PHONE_WEEKS = 26;

async function CodingRhythm() {
  const activity = await getActivity();
  const link = (
    <a href={site.github} className="link">
      See GitHub
    </a>
  );
  if (!activity) return <p className="text-sm text-muted">Activity could not be loaded just now. {link}</p>;

  const weeks = toWeeks(activity.contributions);
  const total = activity.total.lastYear.toLocaleString("en");

  return (
    <>
      <div role="img" aria-label={`Calendar of ${total} GitHub contributions in the last year`} className="flex gap-[2.5px]">
        {weeks.map((week, i) => (
          <div
            key={i}
            className={`flex-1 flex-col gap-[2.5px] ${i < weeks.length - PHONE_WEEKS ? "hidden md:flex" : "flex"}`}
          >
            {week.map((day, j) => (
              <span
                key={day?.date ?? j}
                title={day ? `${day.count} on ${day.date}` : undefined}
                className={`aspect-square rounded-sm ${day ? levels[day.level] : ""}`}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">
        {total} contributions in the last year<span className="md:hidden">, latest six months shown</span>. {link}
      </p>
    </>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h3 className="mb-3.5 mt-6">{title}</h3>
      {children}
    </>
  );
}

export function About() {
  return (
    <section id="about" className="section">
      <h2>About</h2>
      <p className="mt-3.5 max-w-[640px] text-[17px]">
        My mission is to bridge the gap between cutting-edge technology and robust security, creating solutions that are
        secure by design, scalable by nature, and accessible to all.
      </p>
      <p className="mt-3.5 max-w-[640px] text-muted">
        As a full-stack developer with a background in cybersecurity and DevOps, I bring a blend of product engineering
        and security principles to every project. I care about systems that hold up in production, under real users and
        real constraints.
      </p>
      <Group title="How I work">
        <ul className="grid gap-x-[22px] gap-y-4 md:grid-cols-3">
          {strengths.map(({ name, description }) => (
            <li key={name}>
              <h4 className="font-semibold">{name}</h4>
              <p className="mt-[3px] text-sm text-muted">{description}</p>
            </li>
          ))}
        </ul>
      </Group>
      <Group title="Beyond code">
        <ul className="grid gap-x-[22px] gap-y-3.5 md:grid-cols-3">
          {hobbies.map(({ icon, title, often, detail }) => (
            <li key={title} className="flex gap-2.5">
              <Icon name={icon} size={20} className="mt-px text-accent" />
              <div>
                <h4 className="font-semibold">{title}</h4>
                <p className="mt-[3px] text-sm text-muted">
                  {often}. {detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Group>
      <Group title="Coding rhythm">
        <CodingRhythm />
      </Group>
    </section>
  );
}
