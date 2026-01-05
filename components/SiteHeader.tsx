"use client";

import { useState } from "react";
import Image from "next/image";

const NAV_ITEMS = [
  { label: "Media", href: "#media" },
  { label: "Instagram", href: "#news" },
  { label: "Podcast", href: "#youtube" }, // your YouTube podcast section
  { label: "Contact", href: "#contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="
        fixed top-0 inset-x-0 z-40
        bg-slate-950/70 backdrop-blur-md
        border-b border-white/10
        pt-[env(safe-area-inset-top)]
      "
    >
      {/* MAIN BAR */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 md:px-6 py-3 md:py-4">
        {/* Left: Name / Logo */}
        <a
          href="#home"
          className="text-sm md:text-base font-semibold tracking-[0.25em] uppercase text-slate-100"
        >
          ARON D'SOUZA
        </a>

        {/* Center: Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Desktop social + contact */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://www.instagram.com/aronpingdsouza"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center transition hover:opacity-80"
          >
            <Image
              src="/social-logos/instagram-logo.png"
              alt="Instagram"
              width={20}
              height={20}
              className="object-contain opacity-70 hover:opacity-95 brightness-[0.9] hover:brightness-100"
            />
          </a>

          <a
            href="https://www.linkedin.com/in/arondsouza"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center transition hover:opacity-80"
          >
            <Image
              src="/social-logos/linkedin-logo.png"
              alt="LinkedIn"
              width={20}
              height={20}
              className="object-contain opacity-70 hover:opacity-95 brightness-[0.9] hover:brightness-100"
            />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-white/30 
                       bg-white/10 px-4 py-1.5 text-xs font-medium text-slate-50 
                       hover:bg-white/20 hover:border-white/60 transition"
          >
            Contact
          </a>
        </div>

        {/* Right: Mobile 3-dot menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-3 py-1.5"
          aria-label="Open navigation menu"
          aria-expanded={open}
        >
          {/* three dots icon */}
          <div className="flex flex-col items-center justify-center gap-[3px]">
            <span className="block h-1 w-1 rounded-full bg-slate-100" />
            <span className="block h-1 w-1 rounded-full bg-slate-100" />
            <span className="block h-1 w-1 rounded-full bg-slate-100" />
          </div>
        </button>
      </div>

      {/* MOBILE DROPDOWN PANEL */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 text-sm text-slate-200">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 flex items-center justify-between hover:text-white"
              >
                <span>{item.label}</span>
              </a>
            ))}

            {/* Mobile socials */}
            <div className="mt-3 flex items-center gap-3 pt-3 border-t border-white/10">
              <a
                href="https://www.instagram.com/aronpingdsouza"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center transition hover:opacity-80"
              >
                <Image
                  src="/social-logos/instagram-logo.png"
                  alt="Instagram"
                  width={18}
                  height={18}
                  className="object-contain opacity-80"
                />
              </a>
              <a
                href="https://www.linkedin.com/in/arondsouza"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center transition hover:opacity-80"
              >
                <Image
                  src="/social-logos/linkedin-logo.png"
                  alt="LinkedIn"
                  width={18}
                  height={18}
                  className="object-contain opacity-80"
                />
              </a>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="ml-auto inline-flex items-center rounded-full border border-white/30 
                           bg-white/10 px-3 py-1 text-[11px] font-medium text-slate-50 
                           hover:bg-white/20 hover:border-white/60 transition"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
