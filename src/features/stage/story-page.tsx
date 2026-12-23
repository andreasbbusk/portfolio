import { Card } from "./card";
import { DetailPage } from "./detail-page";
import { Picture } from "./picture";
import { RULES } from "./scenes/rules";
import { STORIES, type StoryId } from "./stories";

export function StoryPage({ id }: { id: StoryId }) {
  const index = STORIES.findIndex((story) => story.id === id);
  const story = STORIES[index];

  return (
    <DetailPage
      id={id}
      name={story.name}
      details={story.details}
      facts={[
        ["Year", story.year],
        ["My part", story.role],
        ["Built with", story.tags.join(", ")],
      ]}
      action={story.source}
      picture={<Picture id={id} />}
      rows={
        id === "engredo-hub"
          ? story.points.map((point, row) => ({ ...point, drawing: RULES[row] }))
          : story.points
      }
      images={story.images}
      isProject
      next={
        <div className="pt-[18svh]">
          <p className="px-[4vw] pb-8 text-[clamp(1.35rem,2.2vw,2.2rem)] font-[560] tracking-[-0.025em] max-sm:px-5">
            Next project
          </p>
          <Card story={STORIES[(index + 1) % STORIES.length]} />
        </div>
      }
    />
  );
}
