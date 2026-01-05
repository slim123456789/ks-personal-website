export type Episode = {
  title: string;
  description: string;
  platform: "Spotify" | "Apple" | "YouTube" | "Other";
  link: string;
};

export const EPISODES: Episode[] = [
  {
    title: "Episode 01 · Origin Story",
    description: "How I got started and where this journey is going.",
    platform: "Spotify",
    link: "#",
  },
  {
    title: "Episode 02 · Lessons from 2025",
    description: "My biggest ideas and learnings from this year.",
    platform: "Apple",
    link: "#",
  },
];

export type SocialLink = {
  label: string;
  handle?: string;
  url: string;
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Instagram", handle: "@yourhandle", url: "#" },
  { label: "X (Twitter)", handle: "@yourhandle", url: "#" },
  { label: "LinkedIn", url: "#" },
  { label: "YouTube", url: "#" },
];
