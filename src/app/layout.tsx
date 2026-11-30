import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

// Polices auto-hébergées (OFL). Fraunces garde son axe optique : le contraste monte avec la taille.
const fraunces = localFont({
  variable: "--font-fraunces",
  display: "swap",
  weight: "100 900",
  src: [
    { path: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2", style: "normal" },
    { path: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-italic.woff2", style: "italic" },
  ],
  fallback: ["Georgia", "serif"],
});

const dmSans = localFont({
  variable: "--font-dm-sans",
  display: "swap",
  weight: "100 1000",
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-opsz-normal.woff2",
  fallback: ["system-ui", "Arial"],
});

const dmMono = localFont({
  variable: "--font-dm-mono",
  display: "swap",
  src: [
    { path: "../../node_modules/@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/dm-mono/files/dm-mono-latin-500-normal.woff2", weight: "500" },
  ],
  fallback: ["ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — On observe. Puis on frappe juste.`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { type: "website", locale: "fr_FR", siteName: site.name },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${fraunces.variable} ${dmSans.variable} ${dmMono.variable}`}>
      <body className="tone-noir font-sans antialiased">{children}</body>
    </html>
  );
}
