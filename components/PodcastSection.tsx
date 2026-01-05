import { EPISODES, SOCIAL_LINKS } from "@/content/podcast";

export default function PodcastSection() {
  return (
    <section id="podcast" className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Podcast & Social</h2>
          <p className="mt-1 text-sm text-slate-400">
            Listen in or follow along where you spend the most time.
          </p>
        </div>
      </div>

      
      <div className="grid gap-8 md:grid-cols-[1.6fr,1fr]">
        {/* Episodes */}
        {/* <div className="space-y-4">
          {EPISODES.map((episode) => (
            <article
              key={episode.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 hover:border-slate-600 transition"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                {episode.platform}
              </p>
              <h3 className="mt-2 text-lg font-medium text-white">{episode.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{episode.description}</p>
              <a
                href={episode.link}
                className="mt-3 inline-block text-sm font-medium text-sky-400 hover:text-sky-300"
              >
                Listen →
              </a>
            </article>
          ))}
        </div> */}

        {/* Social */}
        <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
          <h3 className="text-sm font-semibold text-slate-100 tracking-[0.2em] uppercase">
            Social
          </h3>
          <ul className="space-y-3 text-sm">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.url}
                  className="flex items-center justify-between rounded-xl bg-slate-900/80 px-3 py-2 hover:bg-slate-800/80 transition"
                >
                  <span className="text-slate-100">{social.label}</span>
                  <span className="text-xs text-slate-400">
                    {social.handle ? social.handle : "View profile →"}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
