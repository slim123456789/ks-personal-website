import Image from "next/image";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-6 md:flex-row md:items-center md:justify-between">
        {/* Left: name + tiny note */}
        <div className="text-xs text-slate-500">
          <p className="font-semibold tracking-[0.2em] uppercase text-slate-300">
            aron d'souza
          </p>
          <p className="mt-1">
            Copyright © {new Date().getFullYear()} Aron Ping D’Souza · All rights reserved.
          </p>
        </div>

        {/* Right: social icons */}
        <div className="flex items-center gap-4 justify-start md:justify-end">
          <a
            href="https://www.instagram.com/aronpingdsouza"
            target="_blank"
            rel="noreferrer"
            className="flex items-center hover:opacity-100 transition"
          >
            <Image
              src="/social-logos/instagram-logo.png"
              alt="Instagram"
              width={20}
              height={20}
              className="object-contain opacity-80"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/arondsouza"
            target="_blank"
            rel="noreferrer"
            className="flex items-center hover:opacity-100 transition"
          >
            <Image
              src="/social-logos/linkedin-logo.png"
              alt="LinkedIn"
              width={20}
              height={20}
              className="object-contain opacity-80"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
