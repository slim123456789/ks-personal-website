"use client";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        h-screen
        w-full
        overflow-hidden
      "
    >
      {/* FULL-WIDTH / FULL-HEIGHT BACKGROUND VIDEO */}
      <video
        src="/hero/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
        "
      />

      {/* DARK OVERLAY FOR READABILITY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/60" />


      {/* CENTERED CONTENT ON TOP */}
      <div
        className="
          relative z-10
          flex
          h-full
          w-full
          items-center
          justify-center
        "
      >
        <div className="max-w-3xl px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-slate-200 uppercase">
            Enhanced Games | OPEN | Chief of Staff Association
          </p>

          <h1 className="mt-4 text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white">
            Dr Aron D'Souza
          </h1>

          <p className="mt-3 text-m uppercase tracking-[0.2em] text-slate-300">
            BA(Hons.) BA(Jurisprudence)(Hons.) MA(Oxon.) Ph.D.

          </p>

          <p className="mt-5 text-xl md:text-xl lg:text-2xl max-w-3xl mx-auto text-slate-200">
            Aron D’Souza is the Founder of the Enhanced Games. 
            <br></br>
            Previously, he led Peter Thiel’s litigation against Gawker Media involving the wrestler Hulk Hogan, which resulted in one of the largest invasion of privacy judgement in history.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {/* <a
              href="#podcast"
              className="rounded-full bg-white px-8 py-3 text-sm font-medium text-slate-900 shadow-lg hover:bg-slate-100 transition"
            >
              Listen / Follow
            </a> */}
            <a
              href="#contact"
              className="rounded-full border border-white/70 px-8 py-3 text-sm font-medium text-white hover:bg-white/30 transition"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
