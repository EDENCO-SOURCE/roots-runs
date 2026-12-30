import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { servicesOptions } from "@/lib/content.functions";
import { PageHero } from "@/components/site/PageHero";
import { whatsappLink, DISCLAIMER } from "@/content/site";

export const Route = createFileRoute("/services_/$slug")({
  loader: async ({ params, context }) => {
    const services = await context.queryClient.ensureQueryData(
      servicesOptions()
    );

    const service = services.find((item) => item.slug === params.slug);

    if (!service) {
      throw notFound();
    }

    return service;
  },

  head: ({ loaderData: service }) => ({
    meta: [
      {
        title: service
          ? `${service.title} | Roots & Runs Diaspora Concierge`
          : "Service not found | Roots & Runs",
      },
      {
        name: "description",
        content: service?.summary ?? "",
      },
      {
        property: "og:title",
        content: service?.title ?? "Roots & Runs",
      },
      {
        property: "og:description",
        content: service?.summary ?? "",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
  }),

  component: ServicePage,

  notFoundComponent: () => (
    <div className="px-5 py-40">
      <h1>Service not found</h1>
      <Link to="/services">See our services</Link>
    </div>
  ),

  errorComponent: () => (
    <p className="px-5 py-40">
      This service could not be loaded. Please refresh to retry.
    </p>
  ),
});

function ServicePage() {
  const service = Route.useLoaderData();

  const faqSchema =
    service.faqs && service.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      ) : null}

      <PageHero
        eyebrow={service.title}
        title={service.heading ?? service.tagline ?? service.title}
        lede={service.summary}
        image={service.image}
        imageAlt={service.imageAlt}
      />

      <section className="mx-auto max-w-4xl space-y-12 px-5 py-20 md:px-12">
        {service.intro && service.intro.length > 0 ? (
          <div className="space-y-6">
            {service.intro.map((paragraph) => (
              <p
                key={paragraph}
                className="text-lg leading-relaxed text-foreground/85"
              >
                {paragraph}
              </p>
            ))}
          </div>
        ) : null}

        {service.lists?.map((list) => (
          <div key={list.title}>
            <h2 className="text-3xl font-semibold text-forest">
              {list.title}
            </h2>

            <ul className="mt-6 space-y-4">
              {list.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-forest/15 pb-4 text-base leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest"
                  >
                    ✓
                  </span>

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {service.howItWorks && service.howItWorks.length > 0 ? (
          <section
            aria-labelledby="how-it-works-heading"
            className="space-y-8"
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-forest">
                Simple and personal
              </p>

              <h2
                id="how-it-works-heading"
                className="mt-3 text-3xl font-semibold text-forest md:text-4xl"
              >
                How It Works
              </h2>

              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                From your first enquiry to the final update, we make arranging
                support back home straightforward.
              </p>
            </div>

            <div className="space-y-6">
              {service.howItWorks.map((step, index) => (
                <div
                  key={step.title}
                  className="flex gap-5 border-b border-forest/15 pb-6"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest text-white font-semibold">
                    {index + 1}
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-forest">
                      {step.title}
                    </h3>

                    <p className="mt-2 leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {service.faqs && service.faqs.length > 0 ? (
          <section aria-labelledby="service-faq-heading" className="space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-forest">
                Need more information?
              </p>

              <h2
                id="service-faq-heading"
                className="mt-3 text-3xl font-semibold text-forest md:text-4xl"
              >
                Frequently Asked Questions
              </h2>

              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Find answers to common questions about this service and how
                Roots & Runs can support you and your loved ones in Kenya.
              </p>
            </div>

            <div className="space-y-3">
              {service.faqs.map((faq, index) => (
                <details
                  key={`${faq.question}-${index}`}
                  className="group rounded-lg border border-forest/15 bg-white p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-forest">
                    <span>
                      <span className="mr-2 text-gold">Q{index + 1}.</span>
                      {faq.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xl transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>

                  <p className="mt-4 border-t border-forest/10 pt-4 text-base leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        <p className="border-l-4 border-gold pl-4 text-sm leading-relaxed text-muted-foreground">
          {service.note ?? DISCLAIMER}
        </p>

        <div className="rounded-xl bg-forest p-8 text-white md:p-10">
          <h2 className="text-2xl font-semibold md:text-3xl">
            You may be far away, but you don&apos;t have to do everything from
            afar.
          </h2>

          <p className="mt-4 leading-relaxed text-white/80">
            Let Roots & Runs help you stay connected with the people who matter
            most. Tell us what your family needs and we will help arrange the
            support.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              to="/contact"
              search={{ service: service.title }}
              className="btn btn-gold"
            >
              Request This Service
            </Link>

            <a
              href={whatsappLink(service.title)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-forest border border-white/40"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
