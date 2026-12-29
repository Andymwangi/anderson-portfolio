import Link from "next/link";
import { Chips } from "@/components/chips";
import { Footer } from "@/components/footer";
import { Icon } from "@/components/icons";
import { PageBar } from "@/components/page-bar";
import { CopyLink } from "@/components/project/copy-link";
import { Decisions, Features, ProjectFacts } from "@/components/project/parts";
import { Stage } from "@/components/project/stage";
import { Screenshot } from "@/components/screenshot";
import { nextProject, type Project } from "@/lib/content/projects";

/** The full project page. `inWindow` is for phones, where it opens over the home page. */
export function ProjectDetails({ project, inWindow }: { project: Project; inWindow?: boolean }) {
  const [top, lower] = project.scenes;
  const next = nextProject(project.slug);
  const Main = inWindow ? "div" : "main";
  const nextStyle =
    "group flex items-center gap-4 border-t border-line px-[18px] py-[18px] -outline-offset-2 md:px-7";
  const nextLink = (
    <>
      <span className="aspect-[2.32] w-[110px] shrink-0 overflow-hidden rounded-md md:w-[150px]">
        <Screenshot shot={{ ...next.shot, alt: "" }} sizes="150px" />
      </span>
      <span className="flex-1">
        <span className="block text-[13px] text-muted">Next project</span>
        <span className="block text-base font-semibold group-hover:text-accent">{next.name}</span>
        <span className="hidden text-sm text-muted md:block">{next.tagline}</span>
      </span>
      <Icon name="next" size={20} />
    </>
  );

  return (
    <>
      <PageBar href="/#work" label="All work" closesWindow={inWindow} />
      <Main className="block px-[18px] pb-[26px] pt-5 md:px-7 md:pb-8 md:pt-[26px]">
        <div className="flex flex-col justify-between gap-3.5 md:flex-row md:items-center">
          <div>
            <h1 className="text-[26px] font-semibold leading-[1.2] tracking-[-0.4px]">{project.name}</h1>
            <p className="mt-0.5 text-muted">{project.tagline}</p>
          </div>
          <div className="flex gap-2">
            {project.url && (
              <a href={project.url} className="btn btn-fill">
                Visit the site
              </a>
            )}
            <CopyLink />
          </div>
        </div>
        <div className="mt-[18px] space-y-[18px] md:mt-6 md:space-y-6">
          <Stage scene={top} eager={!inWindow} />
          <ProjectFacts project={project} className="flex-col gap-2.5 md:flex-row md:gap-11" />
          <p className="max-w-[640px] text-base leading-[1.5] md:text-[17px]">{project.overview}</p>
          <section className="max-w-[640px] leading-[1.55] md:text-base">
            <h2 className="mb-1">Challenge</h2>
            <p>{project.challenge}</p>
          </section>
          {project.role && (
            <section className="max-w-[640px] leading-[1.55] md:text-base">
              <h2 className="mb-1">My part</h2>
              <p>{project.role}</p>
            </section>
          )}
          {lower && <Stage scene={lower} />}
          <section className="max-w-[640px] leading-[1.55] md:text-base">
            <h2 className="mb-1">Solution</h2>
            <p>{project.solution}</p>
            {project.decisions && <Decisions project={project} />}
          </section>
          {project.now && (
            <section className="max-w-[640px] leading-[1.55] md:text-base">
              <h2 className="mb-1">Where it stands</h2>
              <p>{project.now}</p>
            </section>
          )}
          <section>
            <h2 className="mb-2">What it does</h2>
            <Features project={project} />
          </section>
          <section>
            <h2 className="mb-2">Built with</h2>
            <Chips items={project.tech} />
          </section>
        </div>
      </Main>
      {inWindow ? (
        // Replaces this project in history, so closing always returns to the page behind.
        <Link href={`/work/${next.slug}`} replace scroll={false} className={nextStyle}>
          {nextLink}
        </Link>
      ) : (
        // A plain link, because an in-app one would open a window over this page.
        <a href={`/work/${next.slug}`} className={nextStyle}>
          {nextLink}
        </a>
      )}
      <Footer />
    </>
  );
}
