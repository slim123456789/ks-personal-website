// /content/media.ts

export type MediaItem = {
  title: string;
  publication: string;
  summary: string;
  href: string;
  image: string;
};

export const MEDIA_ITEMS: MediaItem[] = [
  {
    title: "Faster, Higher, Stronger—and Full of Drugs. The Billionaire Quest to Hack Sports.",
    publication: "Wall Street Journal",
    summary: "October 24, 2025",
    href: "https://www.wsj.com/sports/enhanced-games-swimmer-world-record-doping-c415384b?gaa_at=eafs&gaa_n=AWEtsqdzG3m1dh-FD-Z7vBzKPrAXjV3j4xPYfM4xIYTuzEfXtXL1cke_xNtVShbYnDc%3D&gaa_ts=69180f49&gaa_sig=RGDh23qA-IWeo8B6MGt9ZtfbcJIdqjPMIcNvAZrIGBtKddeiHr_xRN91H6-QuYcig3E0vsRW2-cLGlqBGJg4-g%3D%3D",
    image: "/media/m1.jpg",
  },
  {
    title: "Enhanced Games founder on the controversial ‘future of sports’",
    publication: "TechCrunch",
    summary: "October 24, 2025",
    href: "https://techcrunch.com/2025/10/24/can-steroids-combat-population-collapse-the-enhanced-games-wants-to-find-out/",
    image: "/media/m2-1.jpg",
  },
  {
    title: "The Definitive, Insane, Swimsuit-Bursting Story of the Steroid Olympics",
    publication: "WIRED",
    summary: "June 8, 2025",
    href: "https://www.wired.com/story/enhanced-games-freestyle-record-las-vegas-steroids/",
    image: "/media/m4.jpg",
  },
  {
    title: "Aron D’Souza, the brash brain behind the “doping Olympics",
    publication: "The Economist",
    summary: "May 23, 2025",
    href: "https://www.economist.com/science-and-technology/2025/05/23/aron-dsouza-the-brash-brain-behind-the-doping-olympics",
    image: "/media/m3-1.jpg",
  },
  {
    title: "An ‘Enhanced’ Version of the Olympics May Happen. Should It?",
    publication: "The New York Times",
    summary: "November 23, 2024",
    href: "https://www.nytimes.com/2024/11/23/style/enhanced-games.html",
    image: "/media/m5.jpg",
  },
  {
    title: "Gawker’s nemesis is working on a social network offering access to the rich",
    publication: "MIT Technology Review",
    summary: "Jaunary 30, 2020",
    href: "https://www.technologyreview.com/2020/01/30/275980/column-aron-dsouza-gawker-jake-lodwick-sarah-cone-social-network-peter-thiel/",
    image: "/media/m6.jpg",
  },
];
