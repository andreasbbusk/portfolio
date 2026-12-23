import type { Metadata } from "next";
import { DM_Sans, DM_Mono, Figtree } from "next/font/google";
import { SITE_NAME } from "@/config/metadata";
import { getSiteUrl } from "@/config/site-url";
import { SpeedInsights } from "@vercel/speed-insights/next";

import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-mono",
  weight: ["300", "400", "500"],
});

const figtree = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: `Frontend Developer in Aarhus | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  // Lets Google show large image previews and full-length snippets.
  robots: { googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${dmMono.variable} ${figtree.variable} antialiased`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
