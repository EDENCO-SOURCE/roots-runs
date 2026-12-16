import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { SERVICES, STEPS, photos } from "@/content/site";
import { cn } from "@/lib/utils";

const TITLE = "How we help — Roots & Runs Diaspora Concierge";
const DESCRIPTION =
  "Hospital and home visits, family check-ins, boarding school visits, gifts, errands, property checks, bereavement visits and special occasions across Kenya.";

export const Route = createFileRoute("/services")({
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
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero
        eyebrow="How we help"
        title="Care for your loved ones"
        lede="One-off or ongoing, across all counties in Kenya. Every request is agreed with you first, carried out with kindness, and followed by a clear update."
        image={photos.servicesHero.src}
        imageAlt={photos.servicesHero.alt}
      >
        <ul className="mt-12 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link
                to="/services"
                hash={s.slug}
                className="block border border-forest/30 px-4 py-2 text-sm text-forest transition-colors hover:border-gold-deep hover:text-gold-deep"
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      {SERVICES.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={s.slug}
            id={s.slug}
            className={cn("border-b border-forest/15", flip && "bg-card")}
          >
            <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-20 md:px-12 md:py-28 lg:grid-cols-2 lg:gap-24">
              <Reveal
                className={cn("lg:sticky lg:top-28 lg:self-start", flip && "lg:order-2")}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-deep">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    loading="lazy"
                    width={1600}
                    height={1200}
                    className="size-full object-cover transition-transform duration-[2000ms] ease-out hover:scale-105"
                  />
                  <span className="absolute left-0 top-0 bg-gold px-4 py-2 font-display text-3xl text-forest-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <p className="eyebrow text-gold-deep">{s.title}</p>
                <h2 className="mt-5 font-display text-4xl font-medium leading-[1.06] text-forest md:text-6xl">
                  {s.heading ?? s.title}
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{s.summary}</p>
                {s.intro?.map((p) => (
                  <p key={p} className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
                {s.lists?.map((l) => (
                  <div key={l.title} className="mt-10">
                    <h3 className="font-display text-2xl font-medium text-forest">{l.title}</h3>
                    <ul className="mt-4">
                      {l.items.map((it) => (
                        <li
                          key={it}
                          className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4 border-t border-forest/15 py-3.5"
                        >
                          <span aria-hidden className="block h-px w-5 -translate-y-1 bg-gold-deep" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                {s.note ? (
                  <p className="mt-8 border-l-2 border-gold pl-5 text-sm italic leading-relaxed text-muted-foreground">
                    {s.note}
                  </p>
                ) : null}
                <Link to="/contact" className="btn btn-forest mt-10">
                  Request support <ArrowRight />
                </Link>
              </Reveal>
            </div>
          </section>
        );
      })}

      <section className="bg-sand text-forest">
        <div className="mx-auto max-w-[90rem] px-5 py-24 md:px-12 md:py-32">
          <Reveal>
            <p className="eyebrow text-gold-deep">How it works</p>
            <h2 className="mt-5 max-w-4xl font-display text-5xl font-medium leading-[1.04] md:text-7xl">
              Four simple steps, from wherever you are.
            </h2>
          </Reveal>
          <ol className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((st, i) => (
              <li key={st.title}>
                <Reveal delay={i * 140}>
                  <span className="block font-display text-8xl leading-none text-gold-deep">{i + 1}</span>
                  <span aria-hidden className="mt-5 block h-px w-full bg-forest/25" />
                  <h3 className="mt-6 font-display text-3xl font-medium">{st.title}</h3>
                  <p className="mt-3 leading-relaxed text-forest/80">{st.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
