
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteHero } from "@/components/site/SiteHero";
import { Reveal } from "@/components/site/Reveal";
import { ServiceIndex } from "@/components/site/ServiceIndex";
import { CtaBand } from "@/components/site/CtaBand";
import {
  NEEDS,
  REASONS,
  STEPS,
  photos,
  SERVICES_LABEL,
  SERVICES_LINK_LABEL,
} from "@/content/site";
import { POSTS } from "@/content/blog";

const TITLE = "Roots & Runs Diaspora Concierge — Your trusted hands back home";
const DESCRIPTION =
  "Warm, dependable support for the people and responsibilities you love in Kenya. Created exclusively for Kenyans living, working or studying abroad.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SiteHero />

      {/* About */}
      <section className="mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-gold-deep">About</p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[1.04] text-forest md:text-7xl">
              Caring from a distance is more than sending money.
            </h2>
            <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Living abroad means carrying two places in your heart. Between demanding work,
                limited leave, studies, visas and time zones, showing up for the people you love in
                Kenya is not always possible, however much you want to.
              </p>
              <p>
                Roots &amp; Runs adds a personal touch to your support: a visit, a helping hand and
                thoughtful follow-through. We never replace family. We simply stand in for you,
                gently and faithfully, so you remain part of their everyday lives.
              </p>
            </div>
            <Link to="/about" className="btn btn-line-dark mt-10">
              Our story <ArrowRight />
            </Link>
          </Reveal>

          <Reveal delay={150} className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={photos.homeCare.src}
                alt={photos.homeCare.alt}
                loading="lazy"
                width={3000}
                height={3750}
                className="size-full object-cover"
              />
            </div>
            <p className="absolute -bottom-6 left-0 max-w-[16rem] bg-forest px-6 py-5 font-display text-2xl italic leading-snug text-cream md:-left-10">
              Close in heart, present through us.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-20 md:mt-24">
          <h3 className="font-display text-3xl font-medium text-forest md:text-4xl">
            You may need someone to…
          </h3>
          <ul className="mt-6 grid border-t border-forest/20 sm:grid-cols-2 lg:grid-cols-4">
            {NEEDS.map((n, i) => (
              <li
                key={n}
                className="group border-b border-forest/20 p-6 transition-colors duration-500 hover:bg-forest hover:text-cream sm:border-r lg:[&:nth-child(4n)]:border-r-0"
              >
                <span className="text-[0.65rem] font-medium tracking-[0.3em] text-gold-deep group-hover:text-gold">
                  0{i + 1}
                </span>
                <p className="mt-4 text-[1.05rem] leading-snug">{n}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-20">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5 md:mb-12">
          <div>
            <p className="eyebrow text-gold-deep">{SERVICES_LABEL}</p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[1.04] text-forest md:text-7xl">
              Care for your loved ones
            </h2>
          </div>
          <Link to="/services" className="btn btn-line-dark">
            {SERVICES_LINK_LABEL} <ArrowRight />
          </Link>
        </Reveal>
        <ServiceIndex />
      </section>

      {/* For busy professionals */}
      <section className="bg-sand text-forest">
        <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-16 md:px-12 md:py-20 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow text-gold-deep">For busy professionals</p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[1.04] md:text-7xl">
              For those who would be there if they could.
            </h2>
            <div className="mt-8 max-w-xl space-y-4 text-lg leading-relaxed text-forest/85">
              <p>
                You work hard, and much of that hard work is for the people back home. But a shift
                you cannot swap, a deadline you cannot move, a visa still pending or a flight you
                cannot afford this month: life does not always leave room to travel.
              </p>
              <p>
                That does not make you any less present in your family’s life, and you should not
                have to carry the guilt alone. Roots &amp; Runs is here for exactly these seasons.
                We show up warmly on your behalf, so the people who matter to you feel remembered,
                and you feel at peace.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <figure className="mb-6 aspect-[16/10] overflow-hidden border border-forest/10">
              <img
                src={photos.familyVisit.src}
                alt={photos.familyVisit.alt}
                loading="lazy"
                width={1400}
                height={1033}
                className="size-full object-cover"
              />
            </figure>
            <h3 className="font-display text-3xl italic text-gold-deep">
              Whatever is keeping you away
            </h3>
            <ul className="mt-4">
              {REASONS.map((r) => (
                <li
                  key={r}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-5 border-t border-forest/20 py-4 text-lg last:border-b"
                >
                  <span
                    aria-hidden
                    className="block h-px w-6 translate-y-[-0.3em] bg-gold"
                  />
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-20">
        <Reveal>
          <p className="eyebrow text-gold-deep">How it works</p>
          <h2 className="mt-5 max-w-4xl font-display text-5xl font-medium leading-[1.04] text-forest md:text-7xl">
            Four simple steps, from wherever you are.
          </h2>
        </Reveal>

        <ol className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 140} className="group">
                <span className="block font-display text-8xl leading-none text-gold transition-colors duration-500 group-hover:text-forest">
                  {i + 1}
                </span>
                <span
                  aria-hidden
                  className="mt-4 block h-px w-full bg-forest/25"
                />
                <h3 className="mt-4 font-display text-3xl font-medium text-forest">
                  {s.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {s.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* In loss, too */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-[90rem] items-center gap-10 px-5 py-16 md:px-12 md:py-20 lg:grid-cols-2 lg:gap-16">
          <Reveal className="aspect-[3/2] overflow-hidden">
            <img
              src="/images/home-bereavement.jpg"
              alt="An African woman offering compassionate support during a home visit to an elderly family member"
              loading="lazy"
              width={1200}
              height={800}
              className="size-full object-cover transition-transform duration-[2000ms] hover:scale-105"
            />
          </Reveal>

          <Reveal delay={150}>
            <p className="eyebrow text-gold-deep">In loss, too</p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.06] text-forest md:text-6xl">
              When you could not be there to say goodbye.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Distance, work, visas and flights do not always allow you to travel home for a
              funeral, and missing it can weigh heavily on the heart. We can be present on your
              behalf, with dignity and compassion, so your family knows you are with them.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-forest">
                Request a bereavement visit <ArrowRight />
              </Link>
              <Link
                to="/services"
                hash="bereavement-and-after-burial-visits"
                className="btn btn-line-dark"
              >
                What we can do
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Name + promise */}
      <section className="mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-20">
        <Reveal>
          <p className="eyebrow text-gold-deep">What our name means</p>
        </Reveal>

        <div className="mt-8 grid border-y border-forest/20 md:grid-cols-2">
          <Reveal className="py-8 md:border-r md:border-forest/20 md:py-12 md:pr-10">
            <h2 className="font-display text-7xl font-medium text-forest md:text-9xl">
              Roots
            </h2>
            <p className="mt-4 text-xl text-muted-foreground">
              is home, family, culture and belonging.
            </p>
          </Reveal>

          <Reveal
            delay={150}
            className="border-t border-forest/20 py-8 md:border-t-0 md:py-12 md:pl-10"
          >
            <h2 className="font-display text-7xl font-medium italic text-gold-deep md:text-9xl">
              Runs
            </h2>
            <p className="mt-4 text-xl text-muted-foreground">
              are the errands and practical tasks that keep everyday life moving.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <p className="font-display text-3xl leading-snug text-forest">
            Together, they connect your life abroad with the people you care about in Kenya.
          </p>
          <div>
            <p className="eyebrow text-gold-deep">Our promise to you</p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Kindness, clear communication and deep respect for your family’s privacy. We are
              honest about what we can do, careful with the details you share, and especially
              mindful when children are involved. We are committed to keeping you informed every
              step of the way. You may be far from home, but you can still be part of the moments
              that matter.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Blog */}
      <section className="border-t border-forest/15 bg-card">
        <div className="mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-20">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-gold-deep">From the blog</p>
              <h2 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.06] text-forest md:text-6xl">
                Honest guidance for caring from a distance.
              </h2>
            </div>
            <Link to="/blog" className="btn btn-line-dark">
              Read the blog <ArrowRight />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {POSTS.map((p, i) => (
              <Reveal key={p.slug} delay={i * 120}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group block"
                >
                  <p className="eyebrow mt-6 text-gold-deep">
                    {p.category} · {p.minutes} min
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-medium leading-tight text-forest">
                    {p.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {p.excerpt}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-forest">
                    Read{" "}
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
