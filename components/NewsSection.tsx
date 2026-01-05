import Image from "next/image";
import { NEWS_ITEMS } from "@/content/news";
import MediaSection from "../components/MediaSection";


type InstagramPost = {
  href: string;
  src: string;
  alt: string;
};

const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    href: "https://www.instagram.com/p/DGV-FPesBwp/?img_index=1",
    src: "/instagram/ig1.jpg",
    alt: "Instagram preview 1",
  },
  {
    href: "https://www.instagram.com/p/DJZNRnEuTsU/",
    src: "/instagram/ig2.jpg",
    alt: "Instagram preview 2",
  },
  {
    href: "https://www.instagram.com/p/DKH0VbitlG4/?img_index=1",
    src: "/instagram/ig3.jpg",
    alt: "Instagram preview 3",
  },
  {
    href: "https://www.instagram.com/p/DQU6KvxEjG0/",
    src: "/instagram/ig4.jpg",
    alt: "Instagram preview 4",
  },
  {
    href: "https://www.instagram.com/p/DPraAJ1DjdQ/",
    src: "/instagram/ig5.jpg",
    alt: "Instagram preview 5",
  },
  {
    href: "https://www.instagram.com/p/DPpC-_7DkSz/",
    src: "/instagram/ig6.jpg",
    alt: "Instagram preview 6",
  },
  {
    href: "https://www.instagram.com/p/DPQ9EQFDujW/",
    src: "/instagram/ig7.jpg",
    alt: "Instagram preview 7",
  },
  {
    href: "https://www.instagram.com/p/DO0sTnXDLun/",
    src: "/instagram/ig8.jpg",
    alt: "Instagram preview 8",
  },
  {
    href: "https://www.instagram.com/p/DOvF6NvDM-s/?img_index=1",
    src: "/instagram/ig9.jpg",
    alt: "Instagram preview 9",
  },
];

export default function NewsSection() {
  return (
    <section id="news" className="space-y-8 scroll-mt-24">
      <div className="rounded-3xl border border-white/5 bg-slate-900/40 px-6 py-8 md:px-8 md:py-10 shadow-[0_18px_45px_rgba(15,23,42,0.85)]">
        {/* Header */}
        <div className="text-center space-y-1">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Instagram
          </h2>
          <p className="text-sm text-slate-400">
            Follow{" "}
            <a
              href="https://www.instagram.com/aronpingdsouza/"
              target="_blank"
              rel="noreferrer"
              className="text-sky-400 hover:text-sky-300 transition-colors"
            >
              @aronpingdsouza.
            </a>
          </p>
        </div>

        {/* Grid */}
        <div className="mt-6 grid grid-cols-3 gap-3 max-w-4xl mx-auto">
          {INSTAGRAM_POSTS.slice(0, 9).map((post) => (
            <a
              key={post.href}
              href={post.href}
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-900/80 transition"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/30 opacity-0 group-hover:opacity-100 transition" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
