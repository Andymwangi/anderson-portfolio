import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { BottomBlur } from "@/components/bottom-blur";
import { SignalProvider } from "@/components/signal";
import { sceneScript } from "@/lib/scene";
import { site } from "@/lib/site";
import "./globals.css";

const familjen = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-familjen" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Anderson Mwangi, full-stack developer in Nairobi", template: "%s | Anderson Mwangi" },
  description:
    "Full-stack developer in Nairobi building offline-first mobile apps, hardened backend APIs and cloud infrastructure.",
  openGraph: { type: "website", siteName: site.name, locale: "en_KE" },
  twitter: { card: "summary_large_image", creator: "@andymwangii" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#d9e4e9" },
    { media: "(prefers-color-scheme: dark)", color: "#130d0a" },
  ],
};

export default function RootLayout({ children, modal }: { children: ReactNode; modal: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" className={familjen.variable}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: sceneScript }} />
        <ThemeProvider attribute="class" defaultTheme="system" storageKey="theme" disableTransitionOnChange>
          <SignalProvider>
            {children}
            {modal}
            <BottomBlur />
          </SignalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
