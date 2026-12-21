import type { CSSProperties } from "react";
import Image from "next/image";
import { background, roles, type RoleKind } from "@/lib/content/experience";
import { currentMonth, formatRange, roleBeads, timelineYears } from "@/lib/timeline";
import { cn } from "@/lib/utils";

const KINDS: Record<RoleKind, { label: string; bead: string }> = {
  "full-time": { label: "Full-time", bead: "bg-accent" },
  freelance: { label: "Freelance", bead: "bg-ink" },
  internship: { label: "Internship", bead: "bg-bead-green" },
};

const columns = (count: number): CSSProperties => ({ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` });

export function Experience() {
  const now = currentMonth();
  const years = timelineYears(roles, now);

  return (
    <section id="experience" aria-labelledby="experience-heading" className="bg-surface">
      <div className="shell py-16 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-[760px]">
            <h2 id="experience-heading" className="text-[44px] leading-[1.08] tracking-[-0.02em] lg:text-[60px]">
              A bead for every month
            </h2>
            <p className="mt-5 text-[17px] text-muted lg:text-[19px]">
              The pattern comes from the bracelet I’m wearing in the photo. Freelance work has run alongside every role.
            </p>
          </div>
          <Image
            src="/bracelet.jpg"
            alt="A wrist with a red, white, green and black beaded bracelet beside a black watch."
            width={1110}
            height={789}
            sizes="(min-width: 1024px) 380px, 100vw"
            className="w-full rounded lg:w-[380px]"
          />
        </div>

        <div className="mt-8 lg:mt-16">
          <div
            aria-hidden
            className="grid text-[15px] text-muted lg:ml-[420px] lg:text-base"
            style={columns(years.length)}
          >
            {years.map((year) => (
              <span key={year}>{year}</span>
            ))}
          </div>

          <ul className="mt-6 flex flex-col gap-6 lg:mt-3.5 lg:gap-0">
            {roles.map((role) => (
              <li
                key={role.company}
                className="flex flex-col gap-3 lg:grid lg:grid-cols-[380px_minmax(0,1fr)] lg:items-center lg:gap-10 lg:border-t lg:border-line lg:py-[22px]"
              >
                <div>
                  <h3 className="text-[21px] leading-snug lg:text-[23px]">{role.company}</h3>
                  <p className="text-muted lg:mt-0.5 lg:font-medium lg:text-ink">{role.title}</p>
                  <p className="hidden text-muted lg:mt-0.5 lg:block">{role.work}</p>
                </div>
                <div
                  role="img"
                  aria-label={formatRange(role)}
                  title={formatRange(role)}
                  className="grid gap-[1.5px] lg:gap-[3px]"
                  style={columns(years.length * 12)}
                >
                  {roleBeads(role, years, now).map((lit, index) => (
                    <span
                      key={index}
                      className={cn(
                        "h-4 rounded-[2px] lg:h-6 lg:rounded-[5px]",
                        lit ? `bead-lit ${KINDS[role.kind].bead}` : "bg-bead-off",
                      )}
                      style={lit ? ({ "--bead": index } as CSSProperties) : undefined}
                    />
                  ))}
                </div>
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex gap-5 text-[15px] text-muted lg:mt-0 lg:gap-8 lg:border-t lg:border-line lg:pl-[420px] lg:pt-[18px]">
            {Object.values(KINDS).map(({ label, bead }) => (
              <li key={label} className="flex items-center gap-2">
                <span className={cn("h-4 w-2 rounded-[3px] lg:h-[18px] lg:w-3 lg:rounded-[5px]", bead)} />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 grid gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-14">
          {background.map(({ title, detail }) => (
            <div key={title} className="border-t border-line pt-5 lg:border-0 lg:pt-0">
              <h3 className="text-[21px] lg:text-[23px]">{title}</h3>
              <p className="mt-2 text-muted lg:mt-3 lg:text-[17px] lg:leading-[1.55]">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
