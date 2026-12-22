import { Logo } from "@/components/icons/logo";

/**
 * Runs before first paint, so pages can stay static and the loader never waits
 * for hydration. The animation itself is CSS (globals.css, "Page loader").
 */
const bootScript = `(() => {
  const seen = "portfolio.page-loader.seen=v1";
  if (document.cookie.includes(seen)) return;
  document.cookie = seen + "; Max-Age=86400; Path=/; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : "");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.documentElement;
  const done = () => root.classList.remove("page-loading");
  root.classList.add("page-loading");
  addEventListener("animationend", (event) => { if (event.animationName === "loader-out") done(); });
  addEventListener("pointerdown", done, { once: true });
  addEventListener("keydown", done, { once: true });
  setTimeout(done, 6500);
})()`;

export function PageLoader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      <div
        aria-hidden="true"
        data-lenis-prevent
        className="page-loader fixed inset-0 z-100 bg-background text-foreground"
      >
        <div className="loader-bar absolute inset-x-0 bottom-0 h-2 bg-foreground" />
        <div className="loader-mark flex h-full items-center justify-center">
          <div className="relative flex h-12 w-48 items-center justify-center">
            <Logo className="absolute w-full opacity-20" />
            <Logo className="loader-logo absolute w-full" />
          </div>
        </div>
      </div>
    </>
  );
}
