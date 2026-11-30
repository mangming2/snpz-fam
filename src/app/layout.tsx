import type { Metadata, Viewport } from "next";
import { Big_Shoulders, DM_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--f-display",
});
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--f-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://snpz-fam.vercel.app"),
  title: "SNIPER FAM — Worldwide since 2014",
  description: "Sniper fam · Street Ish fam · Chroma fam. Krump, worldwide since 2014. Welcome to our universe.",
  openGraph: {
    title: "SNIPER FAM",
    description: "Krump. Worldwide since 2014. Welcome to our universe.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0c0c0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
