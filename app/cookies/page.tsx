import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookies and storage",
  description:
    "How this portfolio site uses browser storage and cookies: theme preference and messages waiting to send; no analytics or advertising cookies.",
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookies and storage"
      intro="This portfolio keeps things minimal: there are no analytics or ad cookies. Here is what your browser may store when you use the site."
      updated="29 December 2026"
    >
      <h2>Summary</h2>
      <p>
        This website is a static portfolio with a contact form. It does not load third-party advertising or analytics
        scripts that set tracking cookies. Your browser may store your theme choice, the background you last saw, and a contact
        message that is waiting for a connection. All of it stays on your device as described below.
      </p>

      <h2>Saved message (local storage)</h2>
      <p>
        If you send the contact form without a connection, your message is kept in <strong>localStorage</strong> under the
        key <code>saved-enquiry</code>. It is sent from the contact page when the connection returns, then removed. Clearing this site&apos;s data
        deletes it before it is sent.
      </p>

      <h2>Theme preference (local storage)</h2>
      <p>
        The site uses <strong>next-themes</strong> to remember whether you selected light or dark mode. That setting is
        typically stored in <strong>localStorage</strong> under the key <code>theme</code> (and related keys the library
        uses). It is not used to identify you across the web and is not sent to the site owner when you simply browse
        pages.
      </p>
      <p>
        You can clear it anytime through your browser&apos;s settings (clear site data / local storage for this domain).
      </p>

      <h2>Background (local storage)</h2>
      <p>
        The page has two backgrounds, a savannah and an ocean. The one you last saw, when you saw it, and whether you chose it
        are kept in <strong>localStorage</strong> under the key <code>scene</code>, so a later visit can open on the other one.
        If you chose one, it stays for that visit and the next visit opens on it.
      </p>

      <h2>HTTP cookies</h2>
      <p>
        Routine operation of the hosting platform or framework may set technical cookies for performance, security, or
        routing. This site does not intentionally set additional cookies for marketing or cross-site tracking. If you
        notice a specific cookie you are concerned about, contact the address below and it can be reviewed against the
        current deployment.
      </p>

      <h2>Contact form</h2>
      <p>
        Submitting the contact form does not rely on advertising cookies. Your message is processed as described in the{" "}
        <Link href="/privacy">privacy policy</Link>.
      </p>

      <h2>External sites</h2>
      <p>
        If you follow links to GitHub, LinkedIn, X, or other services, those sites may set their own cookies and storage
        according to their policies.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this notice:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
