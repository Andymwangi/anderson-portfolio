import Image from "next/image";
import Link from "next/link";
import { Screenshot } from "@/components/screenshot";
import { projects, type Project } from "@/lib/content/projects";

function CardText({ project, stacked }: { project: Project; stacked?: boolean }) {
  return (
    <div className="mt-2">
      <div className={stacked ? "justify-between gap-2 md:flex" : "flex justify-between gap-2"}>
        <h3 className="leading-[1.35] group-hover:text-accent">{project.name}</h3>
        <p className={`whitespace-nowrap text-[13px] ${project.status === "Live" ? "text-accent" : "text-muted"}`}>
          {project.status}
        </p>
      </div>
      <p className="text-sm leading-[1.35] text-muted">{project.tagline}</p>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="section !border-t-0">
      <h2>Work</h2>
      <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-[18px] md:grid-cols-[repeat(18,minmax(0,1fr))]">
        {projects.map((project, i) => (
          <li
            key={project.slug}
            className={i === 0 ? "col-span-2 md:col-span-12" : "md:col-span-6"}
          >
            <Link href={`/work/${project.slug}`} scroll={false} className="group block rounded-[7px]">
              {project.cover ? (
                <div
                  className={`overflow-hidden rounded-[7px] ${i === 0 ? "aspect-[2.32]" : "aspect-[2.32] md:aspect-auto md:h-[216px]"}`}
                >
                  <Image
                    src={project.cover}
                    alt={project.shots[0].alt}
                    sizes={i === 0 ? "(min-width: 768px) 502px, 100vw" : "(min-width: 768px) 243px, 50vw"}
                    quality={85}
                    placeholder="blur"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              ) : (
                <div className="aspect-[2.32] overflow-hidden rounded-[7px] ring-1 ring-line">
                  <Screenshot shot={project.shots[0]} sizes="(min-width: 768px) 243px, 50vw" />
                </div>
              )}
              <CardText project={project} stacked={i > 0} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
