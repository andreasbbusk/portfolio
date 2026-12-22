import type { ReactNode } from "react";
import SiteHeader from "@/features/navigation/header";
import { NAV_ITEMS } from "@/features/navigation/nav-items";
import { PageLoader } from "@/features/loader/loader";
import { SmoothScroll } from "@/features/loader/scroll";
import { ScrollControllerProvider } from "@/features/loader/scroll-controller";
import { PageTransition } from "@/features/loader/transition";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageLoader />
      <ScrollControllerProvider>
        <SmoothScroll />
        <div className="page-content">
          <SiteHeader navItems={NAV_ITEMS} />
          <main id="main-content" tabIndex={-1} className="outline-none">
            <PageTransition>{children}</PageTransition>
          </main>
        </div>
      </ScrollControllerProvider>
    </>
  );
}
