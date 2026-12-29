import { Chips } from "@/components/chips";
import { Icon } from "@/components/icons";
import { Decisions, Features, ProjectFacts } from "@/components/project/parts";
import { Stage } from "@/components/project/stage";
import type { Project } from "@/lib/content/projects";

export function WindowBody({ project }: { project: Project }) {
  const [top, lower] = project.scenes;

  return (
    <>
      <header className="sticky top-0 z-10 flex items-center gap-[18px] border-b border-line bg-sheet py-3 pl-[22px] pr-3">
        <div className="flex-1">
          <h2>{project.name}</h2>
          <p className="text-sm text-muted">{project.tagline}</p>
        </div>
        {/* A plain link, because an in-app one would open this same window again. */}
        <a href={`/work/${project.slug}`} className="flex items-center gap-[5px] py-2 text-sm font-medium hover:text-accent">
          Open page
          <Icon name="open" />
        </a>
        <button
          type="button"
          data-close
          aria-label="Close"
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-raise hover:text-ink"
        >
          <Icon name="close-circle" size={24} />
        </button>
      </header>
      <div className="space-y-4 px-[22px] pb-[22px] pt-[18px] leading-[1.5]">
        <Stage scene={top} />
        <ProjectFacts project={project} className="gap-9" />
        <p>{project.overview}</p>
        <section>
          <h3 className="mb-[3px]">Challenge</h3>
          <p>{project.challenge}</p>
        </section>
        {project.role && (
          <section>
            <h3 className="mb-[3px]">My part</h3>
            <p>{project.role}</p>
          </section>
        )}
        {lower && <Stage scene={lower} />}
        <section>
          <h3 className="mb-[3px]">Solution</h3>
          <p>{project.solution}</p>
          {project.decisions && <Decisions project={project} />}
        </section>
        {project.now && (
          <section>
            <h3 className="mb-[3px]">Where it stands</h3>
            <p>{project.now}</p>
          </section>
        )}
        <section>
          <h3 className="mb-1.5">What it does</h3>
          <Features project={project} />
        </section>
        <section>
          <h3 className="mb-1.5">Built with</h3>
          <Chips items={project.tech} />
        </section>
        {project.url && (
          <a href={project.url} className="btn btn-fill !rounded-[7px]">
            Visit the site
          </a>
        )}
      </div>
    </>
  );
}
