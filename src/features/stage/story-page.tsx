"use client";

import { useState } from "react";
import { DetailPage } from "./detail-page";
import { SCENES } from "./scenes";
import { STORIES, type StoryId } from "./stories";

export function StoryPage({ id }: { id: StoryId }) {
  const index = STORIES.findIndex((story) => story.id === id);
  const story = STORIES[index];
  const next = STORIES[(index + 1) % STORIES.length];
  const [step, setStep] = useState(story.firstStep);
  const Scene = SCENES[id];

  return (
    <DetailPage
      current={id}
      name={story.name}
      details={story.details}
      facts={[
        ["Year", story.year],
        ["My part", story.role],
        ["Built with", story.tags.join(", ")],
      ]}
      action={story.source}
      picture={<Scene step={step} onStep={setStep} />}
      rows={story.points}
      images={story.images}
      background={story.background}
      next={{
        href: `/${next.id}`,
        label: `Next, ${next.name}`,
        heading: next.question,
        background: next.background,
      }}
    />
  );
}
