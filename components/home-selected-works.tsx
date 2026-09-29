import Link from "next/link";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/data/projects";
import { TIER_ORDER, getLiveHost, getProjectSlides, type Project } from "@/lib/project-types";
import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCarousel } from "@/components/ui/project-carousel";
import { ProjectClientLine } from "@/components/project-client-line";

/** Projects flagged `featured` in the data file, ranked by tier. */
function getFeatured(): Project[] {
  return projects
    .filter((project) => project.featured)
    .sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier]);
}

export function HomeSelectedWorks() {
  const featured = getFeatured();

  return (
    <Section>
      <SectionHeading
        eyebrow="Selected work"
        title="Recent projects"
        link={{ href: "/projects", label: "All work" }}
      />

      <div className="flex flex-col">
        {featured.map((project, index) => (
          <Reveal
            key={project.id}
            as="article"
            className={cn(
              "grid grid-cols-1 items-start gap-8 py-12 md:py-16 lg:grid-cols-12 lg:gap-14",
              index > 0 && "hairline"
            )}
          >
            <ProjectCarousel
              images={getProjectSlides(project).slice(0, 1)}
              label={project.title}
              barLabel={getLiveHost(project.link) ?? project.client}
              sizes="(max-width: 1024px) 100vw, 672px"
              className={cn("lg:col-span-7", index % 2 === 1 && "lg:order-2")}
            />

            <div className={cn("flex flex-col lg:col-span-5", index % 2 === 1 && "lg:order-1")}>
              <p className="caption">
                {String(index + 1).padStart(2, "0")} &middot; {project.category}
              </p>
              <h3 className="display-md mt-5">{project.title}</h3>
              <ProjectClientLine client={project.client} />
              <p className="prose-copy mt-5">{project.des}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.technologies.slice(0, 5).map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
              <Link href={`/projects#project-${project.id}`} className="text-link mono-label mt-8 w-fit">
                Case study
                <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
