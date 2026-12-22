import { notFound } from "next/navigation";
import { ProjectDetails } from "@/components/project/details";
import { ProjectWindow } from "@/components/project/window";
import { WindowBody } from "@/components/project/window-body";
import { getProject, projects } from "@/lib/content/projects";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

/** Shown when a project is opened from another page. Phones get the full project page instead of a window. */
export default async function InterceptedProject({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <ProjectWindow
      key={project.slug}
      name={project.name}
      wide={<WindowBody project={project} />}
      phone={<ProjectDetails project={project} inWindow />}
    />
  );
}
