import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.project-atlas.ca"),
  title: { default: "Project Atlas", template: "%s | Project Atlas" },
  description:
    "Project Atlas brings a cohort of 15 of Canada's most ambitious student founders to live, build and meet investors together. Run by McGill Ventures.",
  icons: { icon: "/atlas-star.png" },
  openGraph: {
    title: "Project Atlas",
    description: "A cohort, a hacker house and a fund for Canada's most ambitious student founders.",
    images: ["/photos/cohort-osler.jpg"],
  },
};

// On a refresh only: skip the browser's scroll restoration and any #section in the URL, then start at the top.
// Other navigations (back and forward, links to /#season-2 from other pages) keep their normal behaviour.
const RELOAD_TO_TOP = `(function(){try{
var n=performance.getEntriesByType("navigation")[0];
if(!n||n.type!=="reload")return;
history.scrollRestoration="manual";
if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);
addEventListener("load",function(){scrollTo({top:0,behavior:"instant"});setTimeout(function(){history.scrollRestoration="auto"},0)});
}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${instrument.variable}`}>
      <head>
        {/* Runs before paint: on a refresh, start at the top so the hero plays (see RELOAD_TO_TOP). */}
        <script dangerouslySetInnerHTML={{ __html: RELOAD_TO_TOP }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[10px] focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
