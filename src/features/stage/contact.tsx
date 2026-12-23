import { CONTACT_EMAIL, CONTACT_LINKS } from "@/features/contact/content";
import { BUTTON, HEADING } from "./styles";
import { ContactScene } from "./scenes/contact";

/** Ends every page, so Contact is always one scroll away. */
export function Contact() {
  return (
    <section id="contact" data-place="contact" className="overflow-clip pt-[22svh] pb-[26svh]">
      <div className="depth-text px-[4vw] max-sm:px-5">
        <h2 className={HEADING}>Need both sides in one person?</h2>
        <p className="mt-8 max-w-[44ch] text-[clamp(1.15rem,1.6vw,1.6rem)] leading-snug tracking-[-0.01em] text-pretty">
          Write to me. If I’m slow to answer, I’m at the gym or cooking.
        </p>
        <div className="mt-10 mb-[14svh] flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={`mailto:${CONTACT_EMAIL}`} className={BUTTON}>
            {CONTACT_EMAIL}
          </a>
          {CONTACT_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 text-lg font-semibold underline-offset-4 hover:underline"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
      <div className="depth-picture">
        <ContactScene />
      </div>
    </section>
  );
}
