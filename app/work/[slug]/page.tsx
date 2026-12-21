import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { ImpactFigures } from "@/components/impact-figures";
import { ThemeToggle } from "@/components/theme-toggle";
import { getNextProject, getProject, projects } from "@/lib/content/projects";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: `${project.name}, ${site.name}`, description: project.opening };
}

const H2 = "text-[32px] leading-tight tracking-[-0.01em] lg:text-[40px]";

export default async function CaseStudyPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = getNextProject(project.slug);

  return (
    <main>
      <div className="bg-field pb-24 text-on-field lg:pb-[216px]">
        <header className="shell flex items-center justify-between py-3 lg:py-5">
          <Link href="/" className="font-display text-[19px] lg:text-xl">
            {site.name}
          </Link>
          <div className="flex items-center gap-3 lg:gap-6">
            <Link href="/#work" className="flex items-center gap-2 font-medium underline-offset-8 hover:underline">
              <Icon name="arrow-left" size={18} />
              All work
            </Link>
            <ThemeToggle />
          </div>
        </header>
        <div className="shell pt-10 lg:pt-20">
          <h1 className="text-[clamp(2.5rem,13vw,3.25rem)] leading-[1.04] tracking-[-0.02em] lg:text-[clamp(5rem,7.8vw,7rem)]">{project.name}</h1>
          <div className="mt-6 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-20">
            <p className="max-w-[620px] font-display text-[22px] leading-[1.4] lg:text-[26px]">{project.opening}</p>
            <dl className="flex flex-col gap-4 lg:shrink-0 lg:flex-row lg:gap-12">
              {[
                ["For", project.client],
                ["Status", project.status],
                ["Built with", project.builtWith.join(", ")],
              ].map(([label, value]) => (
                <div key={label} className="lg:max-w-[190px]">
                  <dt className="text-[15px] text-on-field-muted">{label}</dt>
                  <dd className="mt-1 text-[17px]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 border-b border-on-field-muted py-1.5 text-[17px] font-medium hover:border-on-field"
            >
              Visit the site
              <Icon name="arrow-up-right" size={18} />
            </a>
          ) : null}
        </div>
      </div>

      <div className="shell -mt-16 lg:-mt-40">
        <div className="relative aspect-[128/59] overflow-hidden rounded bg-surface">
          <Image
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            fill
            priority
            quality={85}
            sizes="(min-width: 1440px) 1280px, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>

      <section className="shell grid gap-5 py-16 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-10 lg:py-28">
        <h2 className={H2}>The problem</h2>
        <div className="max-w-[800px]">
          <p className="font-display text-[24px] leading-[1.35] lg:text-[32px]">{project.problem.lead}</p>
          <p className="mt-5 text-[17px] leading-relaxed text-muted lg:mt-6 lg:text-[19px]">{project.problem.detail}</p>
          {project.impact ? (
            <div className="mt-10 border-t border-line pt-8">
              <h3 className="mb-5 font-sans text-muted">Since it went live</h3>
              <ImpactFigures impact={project.impact} />
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-surface">
        <div className="shell py-16 lg:py-28">
          <h2 className={H2}>{project.flow.title}</h2>
          <p className="mt-4 max-w-[760px] text-[17px] text-muted lg:text-[19px]">{project.flow.note}</p>
          <ol className="mt-10 flex flex-col lg:mt-16 lg:flex-row">
            {project.flow.steps.map((step, index) => (
              <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0 lg:flex-1 lg:flex-col lg:gap-6 lg:pb-0 lg:pr-6">
                {index < project.flow.steps.length - 1 ? (
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-[7px] top-0 w-0.5 bg-line lg:bottom-auto lg:left-0 lg:right-0 lg:top-[13px] lg:h-0.5 lg:w-auto"
                  />
                ) : null}
                <span aria-hidden className="relative h-7 w-4 shrink-0 rounded-md bg-accent" />
                <div>
                  <h3 className="text-[21px] leading-snug lg:text-[23px]">{step.title}</h3>
                  <p className="mt-1 text-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-16 lg:py-28">
        <h2 className={H2}>Decisions that shaped it</h2>
        <div className="mt-8 lg:mt-14">
          {project.decisions.map(({ title, detail }) => (
            <div key={title} className="grid gap-2 border-t border-line py-6 lg:grid-cols-2 lg:gap-16 lg:py-8">
              <h3 className="text-[23px] leading-snug lg:text-[28px]">{title}</h3>
              <p className="text-[17px] leading-relaxed text-muted lg:text-lg">{detail}</p>
            </div>
          ))}
        </div>
        {project.moreScreenshots ? (
          <div className="mt-10 grid gap-8 lg:mt-20 lg:grid-cols-2">
            {project.moreScreenshots.map(({ src, alt, caption }) => (
              <figure key={src}>
                <div className="relative aspect-[128/59] overflow-hidden rounded bg-surface">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    quality={85}
                    sizes="(min-width: 1024px) 624px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="mt-3 text-muted">{caption}</figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </section>

      <Link href={`/work/${next.slug}`} className="group block bg-field text-on-field">
        <span className="shell flex items-center justify-between gap-6 py-12 lg:py-20">
          <span>
            <span className="block text-on-field-muted">Next</span>
            <span className="mt-1 block font-display text-[40px] leading-tight tracking-[-0.02em] lg:text-[64px]">
              {next.name}
            </span>
            <span className="mt-1 block text-[17px] text-on-field-muted lg:text-xl">{next.tagline}</span>
          </span>
          <Icon name="arrow-right" size={40} className="shrink-0 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </main>
  );
}
