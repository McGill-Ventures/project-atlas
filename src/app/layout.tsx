import type { Metadata, Viewport } from "next";
import { Jersey_15, Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { InView } from "@/components/InView";
import "./globals.css";

const display = Red_Hat_Display({ subsets: ["latin"], weight: "900", variable: "--font-display" });
const text = Red_Hat_Text({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-text" });
const pixel = Jersey_15({ subsets: ["latin"], weight: "400", variable: "--font-pixel" });

const DESCRIPTION =
  "Project Atlas takes fifteen of Canada's most ambitious young builders to San Francisco in summer 2027. Run by McGill Ventures.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.project-atlas.ca"),
  title: "Project Atlas",
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: "Project Atlas", description: DESCRIPTION, url: "/", siteName: "Project Atlas", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0b0a1e", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${pixel.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <noscript>
          <style>{"#world,#ui,.cue{display:none}main{margin-top:0}"}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        {children}
        <InView />
      </body>
    </html>
  );
}
