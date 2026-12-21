import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { STEPS, photos, SERVICES_LABEL } from "@/content/site";
import { servicesOptions } from "@/lib/content.functions";
import { useSuspenseQuery } from "@tanstack/react-query";

const TITLE = `${SERVICES_LABEL} — Roots & Runs Diaspora Concierge`;
const DESCRIPTION =
  "Hospital and home visits, family check-ins, boarding school visits, gifts, errands, property checks, bereavement visits and special occasions across Kenya.";

export const Route = createFileRoute("/services")({
  loader: ({context}) => { return context.queryClient.ensureQueryData(servicesOptions()).then(() => undefined); },
  errorComponent: () => <p className="px-5 py-40">Services could not be loaded. Please refresh to retry.</p>,
  notFoundComponent: () => <p>Page not found.</p>,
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
  const {data:services}=useSuspenseQuery(servicesOptions());
  return (
    <>
      <PageHero
        eyebrow={SERVICES_LABEL}
        title="Care for your loved ones"
        lede="One-off or ongoing, across all counties in Kenya. Every request is agreed with you first, carried out with kindness, and followed by a clear update."
        image={photos.servicesHero.src}
        imageAlt={photos.servicesHero.alt}
      >
        <ul className="mt-12 flex flex-wrap gap-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                to="/services/$slug"
                params={{slug:s.slug}}
                className="block border border-forest/30 px-4 py-2 text-sm text-forest transition-colors hover:border-gold-deep hover:text-gold-deep"
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="mx-auto max-w-[90rem] px-5 py-20 md:px-12">
        <div className="grid gap-10 md:grid-cols-2">
          {services.map(s => <article key={s.slug} className="border-b border-forest/20 pb-8">
            <Link to="/services/$slug" params={{slug:s.slug}} className="mb-6 block">
              <img src={s.image} alt={s.imageAlt} width={1536} height={1024} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
            </Link>
            <h2 className="font-display text-3xl text-forest">{s.title}</h2>
            {s.tagline ? <p className="mt-3 font-medium italic text-forest">{s.tagline}</p> : null}
            <p className="mt-4 leading-relaxed text-muted-foreground">{s.summary}</p>
            <Link to="/services/$slug" params={{slug:s.slug}} className="btn btn-line-dark mt-6">Explore service <ArrowRight/></Link>
          </article>)}
        </div>
      </section>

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
