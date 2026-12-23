import type { Story } from "./stories";

/** A title and a few sentences per row, with a line between them. */
export function TextRows({ rows }: { rows: Story["steps"] }) {
  return (
    <dl>
      {rows.map(({ title, text }) => (
        <div
          key={title}
          className="grid gap-x-[4vw] gap-y-2 border-t-2 border-ink/15 py-7 md:grid-cols-[1fr_1.6fr]"
        >
          <dt className="text-2xl leading-tight font-semibold tracking-[-0.02em]">{title}</dt>
          <dd className="max-w-[58ch] text-lg leading-normal text-pretty">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
