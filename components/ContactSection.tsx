"use client";

import { FormEvent } from "react";

export default function ContactSection() {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    alert(
      "Thanks for reaching out! (This is a demo form — we’ll wire it up later.)"
    );
  }

  return (
    <section id="contact" className="space-y-8 scroll-mt-32">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Contact
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          I am pleased to receive your inquiries. Thank you for your patience
          awaiting my response as I read every email.
        </p>
      </div>

      {/* Form + Direct box */}
      <div className="grid gap-8 md:grid-cols-[1.3fr,1fr] items-start">
        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
        >
          {/* First + Last name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block pl-[2px] text-xs font-medium text-slate-300 uppercase tracking-[0.2em]">
                First Name
              </label>
              <input
                type="text"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2
                           text-sm text-slate-100 outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label className="block pl-[2px] text-xs font-medium text-slate-300 uppercase tracking-[0.2em]">
                Last Name
              </label>
              <input
                type="text"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2
                           text-sm text-slate-100 outline-none focus:border-sky-400"
              />
            </div>
          </div>

          {/* Email + Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block pl-[2px] text-xs font-medium text-slate-300 uppercase tracking-[0.2em]">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2
                           text-sm text-slate-100 outline-none focus:border-sky-400"
              />
            </div>

            <div>
              <label className="block pl-[2px] text-xs font-medium text-slate-300 uppercase tracking-[0.2em]">
                Phone Number
              </label>
              <input
                type="tel"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2
                           text-sm text-slate-100 outline-none focus:border-sky-400"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block pl-[2px] text-xs font-medium text-slate-300 uppercase tracking-[0.2em]">
              Message
            </label>
            <textarea
              rows={4}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950/60 px-3 py-2 
                         text-sm text-slate-100 outline-none focus:border-sky-400"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5
                       text-sm font-medium text-slate-900 shadow-lg shadow-white/10
                       hover:bg-slate-100 transition"
          >
            Send Message
          </button>
        </form>

        {/* DIRECT CONTACT BOX */}
        <div className="space-y-4 text-sm text-slate-300">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <h3 className="text-xs font-semibold tracking-[0.25em] text-slate-400 uppercase">
              Direct
            </h3>
            <p className="mt-3">
              Prefer email? Reach me at{" "}
              <a
                href="mailto:aron@arondsouza.com"
                className="text-sky-400 hover:text-sky-300"
              >
                aron@arondsouza.com
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
