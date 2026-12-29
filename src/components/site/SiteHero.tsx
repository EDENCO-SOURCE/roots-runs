import { Link } from "@tanstack/react-router";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { HOME_HERO, images, whatsappLink } from "@/content/site";

export function SiteHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const respectPreference = () => {
      if (preference.matches) videoRef.current?.pause();
    };
    respectPreference();
    preference.addEventListener("change", respectPreference);
    return () => preference.removeEventListener("change", respectPreference);
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <section className="relative isolate flex min-h-[52rem] items-center overflow-hidden bg-sand pt-20 text-cream md:min-h-[56rem] md:pt-24 lg:min-h-[48rem] lg:max-h-[60rem] lg:h-[calc(100svh-6rem)]">
      <div className="absolute inset-0 -z-10">
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover object-center"
            width={960}
            height={540}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="African women spending peaceful time together outdoors"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            <source src={images.familyVideo} type="video/mp4" />
          </video>
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest-deep/40" />
      <div className="w-full px-5 py-16 md:px-12 md:py-24">
        <div className="hero-rise hero-video-copy max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold md:text-base">{HOME_HERO.eyebrow}</p>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-[-0.035em] md:text-7xl">
            {HOME_HERO.title}
          </h1>
          <p className="mt-5 text-xl font-normal text-cream/90">{HOME_HERO.tagline}</p>
          <p className="mt-7 text-lg leading-relaxed text-cream">{HOME_HERO.lede}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-gold">{HOME_HERO.primaryLabel} <ArrowRight /></Link>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-line-light bg-forest-deep/60">{HOME_HERO.secondaryLabel}</a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">{HOME_HERO.highlights.map((text) => <li key={text}>{text}</li>)}</ul>
        </div>
      </div>
      <button
        type="button"
        onClick={toggleVideo}
        aria-label={playing ? "Pause family video" : "Play family video"}
        className="absolute bottom-5 right-5 inline-flex size-11 items-center justify-center border border-forest/20 bg-background text-forest transition-colors hover:bg-forest hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold md:bottom-8 md:right-8"
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </section>
  );
}
