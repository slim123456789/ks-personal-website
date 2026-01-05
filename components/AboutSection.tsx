export default function AboutSection() {
  return (
    <section id="about" className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">About Me</h2>
        <p className="mt-1 text-sm text-slate-400">
          A short history and the path that led me here.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-[1.3fr,1fr] items-start">
        <div className="space-y-4 text-sm leading-relaxed text-slate-200">
          <p>
            This is where you tell your story. Where you grew up, what you&apos;re driven by,
            and the themes that show up again and again in your work.
          </p>
          <p>
            Use a few short paragraphs instead of one long wall of text. Think of it as
            a conversation — how you&apos;d explain what you do to someone you actually like.
          </p>
          <p>
            You can highlight what you&apos;re focused on now: building, writing, learning,
            or whatever feels most true this season.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-5 text-sm text-slate-300">
          <h3 className="text-xs font-semibold tracking-[0.25em] text-slate-400 uppercase">
            Snapshot
          </h3>
          <ul className="mt-3 space-y-2">
            <li>📍 Based in: Your City</li>
            <li>🧠 Focus: e.g. product, storytelling, performance</li>
            <li>📚 Always reading: e.g. biographies, essays, sci-fi</li>
            <li>🎧 On repeat: your favorite podcast / artist</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
