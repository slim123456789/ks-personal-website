import Image from "next/image";
import { MEDIA_ITEMS } from "@/content/media";

export default function MediaSection() {
  return (
    <section id="media" className="space-y-8 scroll-mt-32">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Media & Press
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Articles, interviews, and selected coverage.
        </p>
      </div>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {MEDIA_ITEMS.map((item) => (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="group rounded-2xl border border-slate-800 bg-slate-900/40 
                       hover:bg-slate-900/60 hover:border-sky-500/40 transition overflow-hidden"
          >
            {/* Image */}
            <div className="relative h-40 w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-5 space-y-2">
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
                {item.publication}
              </p>

              <h3 className="text-base font-medium text-white leading-snug">
                {item.title}
              </h3>

              <p className="text-sm text-slate-400 line-clamp-2">
                {item.summary}
              </p>

              <span className="text-sm font-medium text-sky-400 group-hover:text-sky-300">
                Read more →
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
