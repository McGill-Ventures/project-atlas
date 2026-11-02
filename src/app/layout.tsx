import type { Metadata } from "next";
import { Instrument_Serif, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-manrope" });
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${jakarta.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
