// app/page.tsx
import Hero from "../components/Hero";
import NewsSection from "../components/NewsSection";
import PodcastSection from "../components/PodcastSection";
import BooksSection from "../components/BooksSection";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import YouTubeCarouselSection from "../components/YouTubeCarouselSection";
import MediaSection from "@/components/MediaSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 overflow-x-hidden">
      <SiteHeader />

      {/* FULL-BLEED HERO WITH VIDEO BACKGROUND */}
      <Hero />

      {/* CENTERED CONTENT BELOW VIDEO */}
      <main className="mx-auto max-w-6xl px-6 pt-24 pb-24 space-y-24">
        <MediaSection />
        <div className="relative my-20 w-full">
          <div className="w-full h-px bg-slate-600/60"></div>
          <div className="absolute inset-0 blur-sm bg-slate-600/20"></div>
        </div>

        {/* INSTAGRAM SECTION */}
        <NewsSection />

        {/* 🔥 PREMIUM CINEMATIC SEPARATOR */}
        <div className="relative my-20 w-full">
          <div className="w-full h-px bg-slate-600/60"></div>
          <div className="absolute inset-0 blur-sm bg-slate-600/20"></div>
        </div>

        {/* PODCAST / YOUTUBE */}
        <YouTubeCarouselSection />

        {/* 🔥 PREMIUM CINEMATIC SEPARATOR */}
        <div className="relative my-20 w-full">
          <div className="w-full h-px bg-slate-600/60"></div>
          <div className="absolute inset-0 blur-sm bg-slate-600/20"></div>
        </div>

        {/* CONTACT */}
        <ContactSection />

      </main>

      <SiteFooter />
    </div>
  );
}
