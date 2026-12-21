import { describe, expect, it } from "vitest";
import { roles } from "@/lib/content/experience";
import { currentMonth, formatRange, roleBeads, timelineYears } from "./timeline";

const dec2026 = { year: 2026, month: 12 };
const role = (company: string) => roles.find((r) => r.company === company)!;
const lit = (company: string, now = dec2026) =>
  roleBeads(role(company), timelineYears(roles, now), now).filter(Boolean).length;

describe("timeline", () => {
  it("spans whole years from the first role", () => {
    expect(timelineYears(roles, dec2026)).toEqual([2023, 2024, 2025, 2026]);
  });

  it("counts both the first and last month of a role", () => {
    expect(lit("Kenya Law")).toBe(5);
    expect(lit("Registrar of Political Parties")).toBe(9);
    expect(lit("Coseke Kenya")).toBe(9);
    expect(lit("Tradecare Africa")).toBe(11);
    expect(lit("Freelance")).toBe(48);
  });

  it("starts Tradecare the month after Coseke ends, with no overlap", () => {
    const years = timelineYears(roles, dec2026);
    const coseke = roleBeads(role("Coseke Kenya"), years, dec2026);
    const tradecare = roleBeads(role("Tradecare Africa"), years, dec2026);
    expect(tradecare.indexOf(true)).toBe(coseke.lastIndexOf(true) + 1);
  });

  it("adds a year in January and leaves future months unlit", () => {
    const jan2027 = { year: 2027, month: 1 };
    const beads = roleBeads(role("Freelance"), timelineYears(roles, jan2027), jan2027);
    expect(beads).toHaveLength(60);
    expect(beads.filter(Boolean)).toHaveLength(49);
  });

  it("uses the Nairobi month at the turn of the year", () => {
    expect(currentMonth(new Date("2026-12-31T20:59:00Z"))).toEqual(dec2026);
    expect(currentMonth(new Date("2026-12-31T21:00:00Z"))).toEqual({ year: 2027, month: 1 });
  });

  it("formats finished and current roles", () => {
    expect(formatRange(role("Coseke Kenya"))).toBe("May 2025 to Jan 2026");
    expect(formatRange(role("Tradecare Africa"))).toBe("Feb 2026 to now");
  });
});
