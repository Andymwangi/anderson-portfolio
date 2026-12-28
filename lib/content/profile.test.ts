import { existsSync, readdirSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { allCertificates, certificates } from "./profile";

const withFiles = certificates.filter(({ file }) => file);

it.each(withFiles)("$title has a PDF and its own Credly badge", ({ file, badge }) => {
  expect(readFileSync(`public${file}`).subarray(0, 5).toString()).toBe("%PDF-");
  expect(badge).toMatch(/^https:\/\/www\.credly\.com\/badges\/[0-9a-f-]{36}$/);
});

it("shares no file or badge between two certificates", () => {
  expect(new Set(withFiles.map(({ file }) => file)).size).toBe(withFiles.length);
  expect(new Set(withFiles.map(({ badge }) => badge)).size).toBe(withFiles.length);
});

it("publishes only the listed files", () => {
  expect(existsSync(`public${allCertificates}`)).toBe(true);
  const listed = [allCertificates, ...withFiles.map(({ file }) => file)].map((path) => path?.split("/").pop());
  expect(readdirSync("public/certificates").sort()).toEqual(listed.sort());
});
