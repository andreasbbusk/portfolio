import type { ReactNode } from "react";
import { SmoothScroll } from "@/features/loader/scroll";
import { ScrollControllerProvider } from "@/features/loader/scroll-controller";
import { Bar } from "@/features/stage/bar";
import { Contact } from "@/features/stage/contact";

export default function StageLayout({ children }: { children: ReactNode }) {
  return (
    <ScrollControllerProvider>
      <SmoothScroll />
      <div className="bg-[#f5b5c5] [font-family:var(--font-schibsted)] text-[#19211e]">
        <main id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Contact />
      </div>
      <Bar />
    </ScrollControllerProvider>
  );
}
