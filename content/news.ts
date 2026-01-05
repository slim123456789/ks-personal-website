export type NewsItem = {
  title: string;
  date: string;
  summary: string;
  link?: string;
};

export const NEWS_ITEMS: NewsItem[] = [
  {
    title: "Launched my personal website",
    date: "2025-11-14",
    summary: "The new hub for my projects, thoughts, and everything I'm building next.",
  },
  {
    title: "Spoke on a podcast about X",
    date: "2025-10-02",
    summary: "Shared my story, lessons learned, and what I'm working on next.",
  },
];
