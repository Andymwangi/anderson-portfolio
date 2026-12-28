import type { toWeeks } from "@/lib/activity";

const levels = ["bg-raise", "bg-[var(--level-1)]", "bg-blue", "bg-[var(--level-3)]", "bg-accent"];

/** One column of the GitHub calendar, from Sunday down to Saturday. */
export function Week({ days, className }: { days: ReturnType<typeof toWeeks>[number]; className: string }) {
  return (
    <div className={`flex-1 flex-col gap-[2.5px] ${className}`}>
      {days.map((day, i) => (
        <span
          key={day?.date ?? i}
          title={day ? `${day.count} on ${day.date}` : undefined}
          className={`aspect-square rounded-sm ${day ? levels[day.level] : ""}`}
        />
      ))}
    </div>
  );
}
