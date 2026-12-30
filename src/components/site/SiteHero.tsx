
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { HOME_HERO, whatsappLink } from "@/content/site";

export function SiteHero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-2rem)] items-center overflow-hidden bg-sand pt-20 text-cream md:min-h-[56rem] md:pt-24 lg:min-h-[48rem] lg:max-h-[60rem] lg:h-[calc(100svh-6rem)]">
      {/* Animated homepage hero background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/roots-runs-home-hero.gif"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover object-center"
          width={1648}
          height={928}
        />
      </div>

      {/* Dark overlay for readable text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-forest-deep/50"
      />

      {/* Hero content */}
      <div className="w-full px-5 py-16 md:px-12 md:py-24">
        <div className="hero-rise hero-video-copy max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold md:text-base">
            {HOME_HERO.eyebrow}
          </p>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-[-0.035em] md:text-7xl">
            {HOME_HERO.title}
          </h1>

          <p className="mt-5 text-xl font-normal text-cream/90">
            {HOME_HERO.tagline}
          </p>

          <p className="mt-7 text-lg leading-relaxed text-cream">
            {HOME_HERO.lede}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/contact" className="btn btn-gold">
              {HOME_HERO.primaryLabel} <ArrowRight />
            </Link>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="btn btn-line-light bg-forest-deep/60"
            >
              {HOME_HERO.secondaryLabel}
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            {HOME_HERO.highlights.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
