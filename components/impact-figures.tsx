import type { Impact } from "@/lib/content/projects";

export function ImpactFigures({ impact }: { impact: Impact[] }) {
  return (
    <dl className="flex gap-4 lg:gap-10">
      {impact.map(({ figure, label }) => (
        <div key={label} className="flex flex-1 flex-col-reverse justify-end gap-1">
          <dt className="text-[15px] leading-snug text-muted lg:text-base">{label}</dt>
          <dd className="font-display text-[26px] leading-tight text-accent lg:text-[40px]">{figure}</dd>
        </div>
      ))}
    </dl>
  );
}
