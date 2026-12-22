import { Icon } from "@/components/icons";
import { services, skillGroups } from "@/lib/content/profile";

export function Services() {
  return (
    <section id="services" className="section">
      <h2>What I do</h2>
      <div className="mt-3.5 grid gap-x-[22px] gap-y-5 md:grid-cols-3">
        {services.map(({ title, detail, includes }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p className="mt-[3px] text-sm text-muted">{detail}</p>
            <ul className="mt-2 text-sm leading-[1.6]">
              {includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" className="section">
      <h2>Stack</h2>
      <div className="mt-3.5 grid gap-x-7 md:grid-cols-2">
        {skillGroups.map(({ title, subtitle, skills }) => (
          <div key={title} className="border-t border-line py-3">
            <h3>{title}</h3>
            <p className="text-sm text-muted">{subtitle}</p>
            <ul className="mt-2 flex flex-wrap gap-x-3.5 gap-y-1.5 text-sm">
              {skills.map(({ name, icon }) => (
                <li key={name} className="flex items-center gap-1.5">
                  <Icon name={icon} size={15} className="text-accent" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
