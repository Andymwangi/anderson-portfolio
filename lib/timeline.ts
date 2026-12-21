import type { Month, Role } from "@/lib/content/experience";

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const toIndex = ({ year, month }: Month) => year * 12 + (month - 1);

/** The current month in Nairobi, whatever timezone the server runs in. */
export function currentMonth(now: Date = new Date()): Month {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Nairobi",
    year: "numeric",
    month: "numeric",
  }).formatToParts(now);
  const read = (type: "year" | "month") => Number(parts.find((part) => part.type === type)?.value);
  return { year: read("year"), month: read("month") };
}

/** Whole calendar years from the earliest role to the current year. */
export function timelineYears(roles: Role[], now: Month): number[] {
  const first = Math.min(...roles.map((role) => role.from.year));
  return Array.from({ length: now.year - first + 1 }, (_, i) => first + i);
}

/** One entry per month on the axis: true when the role was held that month. */
export function roleBeads(role: Role, years: number[], now: Month): boolean[] {
  const axisStart = toIndex({ year: years[0], month: 1 });
  const from = toIndex(role.from);
  const to = Math.min(toIndex(role.to ?? now), toIndex(now));
  return Array.from({ length: years.length * 12 }, (_, i) => {
    const month = axisStart + i;
    return month >= from && month <= to;
  });
}

export function formatRange(role: Role): string {
  const format = ({ year, month }: Month) => `${MONTH_NAMES[month - 1]} ${year}`;
  return `${format(role.from)} to ${role.to ? format(role.to) : "now"}`;
}
