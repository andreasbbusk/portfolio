import { CONTACT_EMAIL, CONTACT_LINKS } from "@/features/contact/content";
import { BUTTON, HEADING, LEAD } from "./styles";

/** Ends every page, so Contact is always one scroll away. */
export function Contact() {
  return (
    <section
      id="contact"
      data-place="contact"
      className="flex min-h-[70svh] flex-col justify-center px-[4vw] pt-[14svh] pb-[calc(10svh+5rem)] outline-none max-sm:px-5"
    >
      <h2 className={HEADING}>Get in touch</h2>
      <p className={LEAD}>Send me an email. I’d like to hear what you’re working on.</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
        <a href={`mailto:${CONTACT_EMAIL}`} className={BUTTON}>
          {CONTACT_EMAIL}
        </a>
        {CONTACT_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 text-lg font-semibold underline decoration-ink/35 underline-offset-4 hover:decoration-ink"
          >
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}
