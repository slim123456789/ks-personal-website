"use client";

import { useState } from "react";
import Image from "next/image";

type Episode = {
  id: string;
  url: string;
  title: string;
  channel: string;
};

const EPISODES: Episode[] = [
  {
    id: "AQNK-lB0V9Q",
    url: "https://www.youtube.com/watch?v=AQNK-lB0V9Q",
    title: "The Enhanced Games: Redefining Human Limits with Dr. Aron D’Souza | Erased! Ep. 22",
    channel: "Erased!",
  },
  {
    id: "qRLAiEZLpVg",
    url: "https://www.youtube.com/watch?v=qRLAiEZLpVg&t=6038s",
    title: "Joe Rogan Experience #2166 - Enhanced Games",
    channel: "PowerfulJRE",
  },
  {
    id: "9BNO6L8lDLk",
    url: "https://www.youtube.com/watch?v=9BNO6L8lDLk",
    title: "Aging Is a Disease—And We Can Cure It: Inside the Vision of Enhanced Games | Dr Aron D'Souza",
    channel: "Lubo Smid Podcast",
  },
  {
    id: "0ngtjS5b-ro",
    url: "https://www.youtube.com/watch?v=0ngtjS5b-ro",
    title: "Age of Superhumans, Steroids & Fall of the Olympics | Enhanced Games, Aron D’Souza",
    channel: "Accelerate Bio Podcast",
  },
  {
    id: "4KNOHkLhjBI",
    url: "https://www.youtube.com/watch?v=4KNOHkLhjBI",
    title: "Aron D'Souza: Sports can be safer without drug testing",
    channel: "Business of Sport",
  },
];

function Thumb({
  episode,
  variant,
  onClick,
}: {
  episode: Episode;
  variant: "side" | "center";
  onClick: () => void;
}) {
  const size =
    variant === "center"
      ? "w-64 md:w-80 scale-100 opacity-100"
      : "w-40 md:w-52 scale-95 opacity-60";
  const border =
    variant === "center"
      ? "border-slate-400 shadow-xl shadow-black/40"
      : "border-slate-800";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative aspect-video overflow-hidden rounded-2xl border bg-slate-900/60 transition-all duration-300 cursor-pointer ${size} ${border}`}
    >
      <Image
        src={`https://img.youtube.com/vi/${episode.id}/hqdefault.jpg`}
        alt={episode.title}
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/40" />
    </button>
  );
}

export default function YouTubeCarouselSection() {
  const [active, setActive] = useState(0);
  const len = EPISODES.length;

  const activeIndex = active;
  const prevIndex = (activeIndex - 1 + len) % len;
  const nextIndex = (activeIndex + 1) % len;

  const activeEpisode = EPISODES[activeIndex];
  const prevEpisode = EPISODES[prevIndex];
  const nextEpisode = EPISODES[nextIndex];

  const goNext = () => setActive(nextIndex);
  const goPrev = () => setActive(prevIndex);

  return (
    <section id="youtube" className="space-y-8 scroll-mt-32">
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Podcast on YouTube
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Watch full conversations in a focused, calm viewer.
        </p>
      </div>

      {/* 3-card, center-focused carousel */}
      <div className="relative max-w-5xl mx-auto flex items-center justify-center">
        {/* left arrow */}
        <button
            type="button"
            onClick={goPrev}
            aria-label="Previous episode"
            className="
                flex absolute left-0 top-1/2 -translate-y-1/2
                items-center justify-center
                rounded-full
                bg-white/40
                backdrop-blur-md
                p-3
                ring-1 ring-white/50
                shadow-lg shadow-black/20
                hover:bg-white/60
                transition
                z-20
            "
        >   
        <span className="text-white text-2xl leading-none">‹</span>
        </button>


        <div className="flex items-center justify-center gap-3 md:gap-6 px-10">
          <Thumb episode={prevEpisode} variant="side" onClick={goPrev} />
          <Thumb
            episode={activeEpisode}
            variant="center"
            onClick={() => {}}
          />
          <Thumb episode={nextEpisode} variant="side" onClick={goNext} />
        </div>

        {/* right arrow */}
        <button
            type="button"
            onClick={goNext}
            aria-label="Next episode"
            className="
                flex absolute right-0 top-1/2 -translate-y-1/2
                items-center justify-center
                rounded-full
                bg-white/40
                backdrop-blur-md
                p-3
                ring-1 ring-white/50
                shadow-lg shadow-black/20
                hover:bg-white/60
                transition
                z-20
            "
        >
        <span className="text-white text-2xl leading-none">›</span>
        </button>

      </div>

      {/* Active metadata */}
      <div className="text-center space-y-2">
        <h3 className="text-base md:text-lg font-medium text-slate-50">
          {activeEpisode.title}
        </h3>
        <p className="text-xs md:text-sm text-slate-400">
          {activeEpisode.channel}
        </p>
        <a
          href={activeEpisode.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full border border-slate-500 px-5 py-2 text-xs md:text-sm font-medium text-slate-100 hover:border-white hover:bg-white/5 transition mt-2"
        >
          Watch on YouTube
          {/* <span className="ml-1 text-base leading-none">↗</span> */}
        </a>
      </div>
    </section>
  );
}
