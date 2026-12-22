import { Screenshot } from "@/components/screenshot";
import type { Project, Shot } from "@/lib/content/projects";

export function ProjectFacts({ project, className }: { project: Project; className: string }) {
  const facts = [
    project.owner ? ["Owner", project.owner] : ["Client", project.client],
    ["Type", project.category],
    ["Status", project.status],
  ];

  return (
    <dl className={`flex text-sm ${className}`}>
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt className="text-[13px] text-muted">{label}</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Features({ project }: { project: Project }) {
  return (
    <ul className="dots space-y-[5px]">
      {project.features.map((feature) => (
        <li key={feature}>{feature}</li>
      ))}
    </ul>
  );
}

export function Picture({ shot, eager }: { shot: Shot; eager?: boolean }) {
  return (
    <figure>
      <div className="aspect-[2.32] overflow-hidden rounded-[9px] ring-1 ring-line">
        <Screenshot shot={shot} sizes="(min-width: 816px) 760px, 100vw" eager={eager} />
      </div>
      {shot.caption && <figcaption className="mt-1.5 text-[13px] text-muted">{shot.caption}</figcaption>}
    </figure>
  );
}
