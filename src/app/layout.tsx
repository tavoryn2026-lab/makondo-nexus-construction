import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Inter } from "next/font/google";
import { PreviewBanner } from "@/components/layout/PreviewBanner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileContactBar } from "@/components/layout/MobileContactBar";
import { SkipLink } from "@/components/layout/SkipLink";
import { brand } from "@/config/brand";
import { site } from "@/content/site";
import { LEGACY_CSS_SCRIPT } from "@/lib/legacy-css";
import "./globals.css";

// Archivo is variable with a width axis, used for expanded architectural headings.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Construction Tender Pricing and BOQ Reviews`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  robots: site.noIndex ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: brand.themeColor,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={`${archivo.variable} ${inter.variable} ${plexMono.variable}`}>
      <head>
        {/* Keeps the site styled on browsers without CSS cascade layers; see legacy-css.ts. */}
        <script dangerouslySetInnerHTML={{ __html: LEGACY_CSS_SCRIPT }} />
        {/* The page's base colours, outside any layer, so even a browser that
            drops every layered rule shows dark, readable text, never white. */}
        <style>{`html{background:#0a0b0d;color:#fff}`}</style>
      </head>
      <body
        id="top"
        className="flex min-h-dvh flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] lg:pb-0"
      >
        <SkipLink />
        <PreviewBanner />
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <MobileContactBar />
      </body>
    </html>
  );
}
