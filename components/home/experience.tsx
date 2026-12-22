import { Chips } from "@/components/chips";
import { Icon } from "@/components/icons";
import { roles } from "@/lib/content/profile";

export function Experience() {
  return (
    <section id="experience" className="section">
      <h2>Experience</h2>
      <div className="mt-1.5 divide-y divide-line">
        {roles.map((role, i) => (
          <details key={role.title + role.company} open={i === 0} className="group py-[11px]">
            <summary className="flex cursor-pointer list-none gap-3.5 [&::-webkit-details-marker]:hidden">
              <div className="flex-1 justify-between gap-3.5 md:flex">
                <div>
                  <h3 className="group-hover:text-accent">{role.title}</h3>
                  <p className="text-sm text-muted">{role.company}</p>
                </div>
                <div className="text-sm text-muted md:whitespace-nowrap md:text-right">
                  <p className="max-md:inline">{role.dates}</p>
                  <span className="md:hidden">, </span>
                  <p className="max-md:inline">{role.type}</p>
                </div>
              </div>
              <Icon
                name="alt-arrow-down"
                size={18}
                className="mt-[3px] text-muted transition-transform group-open:rotate-180 md:mt-3"
              />
            </summary>
            <div className="space-y-2.5 pb-1.5 pt-2 md:pr-8">
              <p>{role.summary}</p>
              <ul className="dots space-y-[5px]">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Chips items={role.tools} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
