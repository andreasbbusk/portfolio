import Image from "next/image";
import { DetailPage } from "./detail-page";
import { Picture } from "./picture";
import { ROWS } from "./scenes/rows";
import { STORIES, type StoryId } from "./stories";
import { HEADING, PANEL, TITLE } from "./styles";
import { TextRows } from "./text-rows";
import { ThingLink } from "./thing";

export function StoryPage({ id }: { id: StoryId }) {
  const index = STORIES.findIndex((story) => story.id === id);
  const { name, line, details, year, role, tags, source, points, steps, images } = STORIES[index];
  const next = STORIES[(index + 1) % STORIES.length];

  return (
    <DetailPage
      id={id}
      name={name}
      line={line}
      details={details}
      facts={[
        ["Year", year],
        ["My part", role],
        ["Built with", tags.join(", ")],
      ]}
      action={source}
    >
      <div className={PANEL}>
        <div className="py-[clamp(2.5rem,9svh,6rem)]">
          <Picture id={id} />
        </div>
      </div>
      <div className="grid gap-x-[3vw] gap-y-12 px-[4vw] pt-[clamp(4rem,11svh,7rem)] max-sm:px-5 md:grid-cols-3">
        {points.map(({ title, text }, row) => (
          <section key={title}>
            {ROWS[id] && (
              <div className="mb-6 rounded-2xl bg-deep p-[clamp(1.25rem,2vw,2.25rem)] text-white">
                {ROWS[id][row]}
              </div>
            )}
            <h2 className="text-2xl leading-tight font-semibold tracking-[-0.02em]">{title}</h2>
            <p className="mt-2 max-w-[38ch] text-lg leading-normal text-pretty">{text}</p>
          </section>
        ))}
      </div>
      {images && (
        <div className="grid gap-x-[1.6vw] gap-y-10 px-[4vw] pt-[clamp(4rem,11svh,7rem)] max-sm:px-5 md:grid-cols-2">
          {images.map(({ caption, alt, ...image }) => (
            <figure key={image.src}>
              <Image
                {...image}
                alt={alt}
                sizes="(min-width: 768px) 46vw, 92vw"
                className="h-auto w-full rounded-2xl"
              />
              <figcaption className="mt-3 max-w-[60ch] text-lg text-pretty">{caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <section className="px-[4vw] pt-[clamp(6rem,16svh,10rem)] max-sm:px-5">
        <h2 className={`${TITLE} mb-[clamp(2rem,5svh,3.5rem)]`}>
          {id === "agents" ? "How a change is made" : "How it works"}
        </h2>
        <TextRows rows={steps} />
      </section>
      <div className="px-[4vw] pt-[clamp(6rem,16svh,10rem)] max-sm:px-5">
        <ThingLink
          id={next.id}
          travels="followed"
          thingClassName="w-[clamp(7.5rem,15vw,16rem)] shrink-0"
          className="group flex items-center gap-[clamp(1.25rem,4vw,5rem)] rounded-[clamp(1.5rem,2.6vw,3rem)] bg-white/20 px-[clamp(0.75rem,3vw,4rem)] py-4 transition-colors duration-150 outline-offset-4 hover:bg-white/30"
        >
          <span className="block">
            <span className="block text-lg">Next project</span>
            <span className={`${HEADING} mt-1.5 block max-sm:text-[2rem]`}>
              {next.name}
            </span>
          </span>
        </ThingLink>
      </div>
    </DetailPage>
  );
}
