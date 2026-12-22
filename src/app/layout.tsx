import type { Metadata } from "next";
import { DM_Sans, DM_Mono } from "next/font/google";
import SiteHeader from "@/features/navigation/header";
import { NAV_ITEMS } from "@/features/navigation/nav-items";
// import { BackToTop } from "@/components/ui/back-to-top";
import { PageLoader } from "@/features/loader/loader";
import { SmoothScroll } from "@/features/loader/scroll";
import { ScrollControllerProvider } from "@/features/loader/scroll-controller";
import { PageTransition } from "@/features/loader/transition";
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

const siteName = "Andreas Busk Mikkelsen";
const siteUrl = getSiteUrl();
const defaultDescription =
  "Web Developer specializing in modern React architecture and polished user experiences.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: `Portfolio | ${siteName}`,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_DK",
    siteName,
    url: "/",
    title: `Portfolio | ${siteName}`,
    description: defaultDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteName} portfolio preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Portfolio | ${siteName}`,
    description: defaultDescription,
    images: ["/opengraph-image"],
  },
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
            <main id="main-content" tabIndex={-1}>
              <PageTransition>{children}</PageTransition>
            </main>
            {/* <BackToTop /> */}
          </div>
        </ScrollControllerProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
