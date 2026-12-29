import { describe, expect, it } from "vitest";
import { acknowledgementEmail, enquiryEmail } from "@/lib/emails";

const role = { kind: "role", name: "Jane Doe", email: "jane@example.com", message: "We are hiring.\nCan we talk?" } as const;

describe("enquiryEmail", () => {
  it("shows typed HTML as text", () => {
    const { html } = enquiryEmail({ ...role, name: '<img src=x onerror="1">', message: "<script>alert(1)</script> & more" });
    expect(html).not.toMatch(/<script|<img/);
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt; &amp; more");
  });

  it("keeps the address from adding anything to the reply link", () => {
    const { html } = enquiryEmail({ ...role, email: "jane+a&bcc=x@example.com" });
    expect(html).toContain("mailto:jane%2Ba%26bcc%3Dx%40example.com?subject=");
  });
});

describe("acknowledgementEmail", () => {
  it.each([
    ["Jane Doe", "Hello Jane,"],
    ["  Wanjikũ  ", "Hello Wanjikũ,"],
    ["O'Brien", "Hello O'Brien,"],
    ["www.spam.example", "Hello,"],
    ["<b>Hi</b>", "Hello,"],
    ["A".repeat(60), "Hello,"],
  ])("greets %s safely", (name, hello) => {
    expect(acknowledgementEmail({ name, kind: "role" }).text.split("\n")[0]).toBe(hello);
  });

  it("offers the CV only for a role", () => {
    expect(acknowledgementEmail(role).html).toContain("Resume.pdf");
    expect(acknowledgementEmail({ ...role, kind: "project" }).html).not.toContain("Resume.pdf");
  });
});
