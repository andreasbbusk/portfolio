import { pageMetadata } from "@/config/metadata";
import { STORIES } from "@/features/stage/stories";
import { StoryPage } from "@/features/stage/story-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return STORIES.map(({ id }) => ({ story: id }));
}

type Props = { params: Promise<{ story: string }> };

/** `dynamicParams` is off, so the address always names a story. */
const findStory = async ({ params }: Props) => {
  const { story: id } = await params;
  return STORIES.find((story) => story.id === id)!;
};

export async function generateMetadata(props: Props) {
  const { id, name, details } = await findStory(props);
  return pageMetadata({ title: name, description: details, path: `/${id}` });
}

export default async function Page(props: Props) {
  const { id } = await findStory(props);
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <StoryPage id={id} />
    </main>
  );
}
