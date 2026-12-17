import { storyImageUrl } from "@/lib/cloudinary";
import catalog from "@/content/home-stories.json";
import type { Locale } from "@/i18n/config";

type Copy = Record<Locale, string>;
export type StoryFrame = { image?: string; video?: string; eyebrow: Copy; title: Copy; body: Copy };
type Story = { id: string; packageSlug?: string; pageLink?: { href: string; label: Copy }; cover?: string; label: Copy; frames: StoryFrame[] };
export const stories: Story[] = catalog;
export const storyCoverUrl = (story: Story) =>
  storyImageUrl(story.cover ? { image: story.cover } : story.frames[0], "cover");
