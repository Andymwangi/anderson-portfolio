import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetails } from "@/components/project/details";
import { Sheet } from "@/components/sheet";
import { getProject, projects } from "@/lib/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const { image, alt } = project.shots[0];

  return {
    title: project.name,
    description: `${project.name}: ${project.tagline}.`,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { images: [{ url: image.src, width: image.width, height: image.height, alt }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <Sheet>
      <ProjectDetails project={project} />
    </Sheet>
  );
}
