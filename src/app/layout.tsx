import type { Metadata } from "next";
import { DM_Sans, DM_Mono } from "next/font/google";
import SiteHeader from "@/features/navigation/header";
import { NAV_ITEMS } from "@/features/navigation/nav-items";
import { PageLoader } from "@/features/loader/loader";
import { SmoothScroll } from "@/features/loader/scroll";
import { ScrollControllerProvider } from "@/features/loader/scroll-controller";
import { PageTransition } from "@/features/loader/transition";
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
      className={`${dmSans.variable} ${dmMono.variable} antialiased`}
    >
      <body>
        <PageLoader />
        <ScrollControllerProvider>
          <SmoothScroll />
          <div className="page-content">
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>
            <SiteHeader navItems={NAV_ITEMS} />
            <main id="main-content" tabIndex={-1} className="outline-none">
              <PageTransition>{children}</PageTransition>
            </main>
          </div>
        </ScrollControllerProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
