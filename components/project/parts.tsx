import type { Project } from "@/lib/content/projects";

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

/** The choices that shaped a project. */
export function Decisions({ project }: { project: Project }) {
  return (
    <dl className="mt-3 space-y-3">
      {project.decisions?.map(({ title, text }) => (
        <div key={title} className="border-l-2 border-accent pl-3.5">
          <dt className="font-semibold">{title}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
