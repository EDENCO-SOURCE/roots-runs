import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { STEPS, photos, SERVICES_LABEL } from "@/content/site";
import { servicesOptions } from "@/lib/content.functions";

const TITLE = `${SERVICES_LABEL} — Roots & Runs Diaspora Concierge`;

const DESCRIPTION =
  "Explore family check-ins, hospital and home visits, boarding school visits, gifts, small event planning, errands, property checks and bereavement support across Kenya. Trusted help for Kenyans abroad.";

export const Route = createFileRoute("/services")({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(servicesOptions()).then(() => undefined),

  errorComponent: () => (
    <p className="px-5 py-40">
      Services could not be loaded. Please refresh to retry.
    </p>
  ),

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
  const { data: services } = useSuspenseQuery(servicesOptions());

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
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="block border border-forest/30 px-4 py-2 text-sm text-forest transition-colors hover:border-gold-deep hover:text-gold-deep"
              >
                {service.title}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Service cards */}
      <section className="mx-auto max-w-[90rem] px-5 py-20 md:px-12">
        <div className="grid gap-10 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.slug}
              className="border-b border-forest/20 pb-8"
            >
              <Link
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="mb-6 flex aspect-[3/2] w-full items-center justify-center overflow-hidden bg-sand"
                aria-label={`Explore ${service.title}`}
              >
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  width={1536}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-contain"
                />
              </Link>

              <h2 className="font-display text-3xl font-bold text-forest">
                {service.title}
              </h2>

              {service.tagline ? (
                <p className="mt-3 text-sm font-normal italic text-forest/80">
                  {service.tagline}
                </p>
              ) : null}

              <p className="mt-4 leading-relaxed text-muted-foreground">
                {service.summary}
              </p>

              <Link
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="btn btn-line-dark mt-6"
              >
                Explore service <ArrowRight aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-sand text-forest">
        <div className="mx-auto max-w-[90rem] px-5 py-24 md:px-12 md:py-32">
          <Reveal>
            <p className="eyebrow text-gold-deep">How it works</p>

            <h2 className="mt-5 max-w-4xl font-display text-5xl font-medium leading-[1.04] md:text-7xl">
              Four simple steps, from wherever you are.
            </h2>
          </Reveal>

          <ol className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 140}>
                  <span className="block font-display text-8xl leading-none text-gold-deep">
                    {index + 1}
                  </span>

                  <span
                    aria-hidden="true"
                    className="mt-5 block h-px w-full bg-forest/25"
                  />

                  <h3 className="mt-6 font-display text-3xl font-medium">
                    {step.title}
                  </h3>

                  <p className="mt-3 leading-relaxed text-forest/80">
                    {step.text}
                  </p>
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
