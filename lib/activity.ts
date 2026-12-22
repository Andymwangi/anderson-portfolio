import type { Activity } from "@/lib/api/github";

export type Day = Activity["contributions"][number];

/** Splits days into Sunday-first weeks. The first week starts with nulls if it is not a full one. */
export function toWeeks(days: Day[]): (Day | null)[][] {
  if (!days.length) return [];
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells = [...Array<null>(offset).fill(null), ...days];
  return Array.from({ length: Math.ceil(cells.length / 7) }, (_, i) => cells.slice(i * 7, i * 7 + 7));
}
