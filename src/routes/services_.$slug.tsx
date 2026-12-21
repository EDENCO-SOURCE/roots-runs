
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { servicesOptions } from "@/lib/content.functions";
import { PageHero } from "@/components/site/PageHero";
import { whatsappLink, DISCLAIMER } from "@/content/site";

export const Route = createFileRoute("/services_/$slug")({
  loader: async ({ params, context }) => {
    const services = await context.queryClient.ensureQueryData(
      servicesOptions()
    );

    const service = services.find((s) => s.slug === params.slug);

    if (!service) throw notFound();

    return service;
  },

  head: ({ loaderData: s }) => ({
    meta: [
      {
        title: s
          ? `${s.title} | Roots & Runs Diaspora Concierge`
          : "Service not found | Roots & Runs",
      },
      {
        name: "description",
        content: s?.summary ?? "",
      },
      {
        property: "og:title",
        content: s?.title ?? "Roots & Runs",
      },
      {
        property: "og:description",
        content: s?.summary ?? "",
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
  const s = Route.useLoaderData();

  const faqSchema =
    s.faqs && s.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: s.faqs.map(
            (faq: { question: string; answer: string }) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })
          ),
        }
      : null;

  return (
    <>
      {/* FAQ structured data for search engines */}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      )}

      {/* Service hero */}
      <PageHero
        eyebrow={s.title}
        title={s.heading ?? s.tagline ?? s.title}
        lede={s.summary}
        image={s.image}
        imageAlt={s.imageAlt}
      />

      <section className="mx-auto max-w-4xl space-y-12 px-5 py-20 md:px-12">

        {/* Service introduction */}
        {s.intro && (
          <div className="space-y-6">
            {s.intro.map((paragraph: string) => (
              <p
                key={paragraph}
                className="text-lg leading-relaxed text-foreground/85"
              >
                {paragraph}
              </p>
            ))}
          </div>
        )}

        {/* What's included */}
        {s.lists?.map((list) => (
          <div key={list.title}>
            <h2 className="text-3xl font-semibold text-forest">
              {list.title}
            </h2>

            <ul className="mt-6 space-y-4">
              {list.items.map((item: string) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-forest/15 pb-4 text-base leading-relaxed"
                >
                  <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                    ✓
                  </span>

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Frequently asked questions */}
        {s.faqs && s.faqs.length > 0 && (
          <section className="space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-forest">
                Need more information?
              </p>

              <h2 className="mt-3 text-3xl font-semibold text-forest md:text-4xl">
                Frequently Asked Questions
              </h2>

              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Find answers to common questions about our family check-in
                services and how we support your loved ones in Kenya.
              </p>
            </div>

            <div className="space-y-3">
              {s.faqs.map(
                (
                  faq: { question: string; answer: string },
                  index: number
                ) => (
                  <details
                    key={faq.question}
                    className="group rounded-lg border border-forest/15 bg-white p-5"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-forest">
                      <span>
                        <span className="mr-2 text-gold">
                          Q{index + 1}.
                        </span>
                        {faq.question}
                      </span>

                      <span className="shrink-0 text-xl transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>

                    <p className="mt-4 border-t border-forest/10 pt-4 text-base leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </details>
                )
              )}
            </div>
          </section>
        )}

        {/* Service disclaimer */}
        <p className="border-l-4 border-gold pl-4 text-sm leading-relaxed text-muted-foreground">
          {s.note ?? DISCLAIMER}
        </p>

        {/* Call to action */}
        <div className="rounded-xl bg-forest p-8 text-white md:p-10">
          <h2 className="text-2xl font-semibold md:text-3xl">
            You may be far away, but you don't have to do everything from afar.
          </h2>

          <p className="mt-4 leading-relaxed text-white/80">
            Let Roots & Runs help you stay connected with the people who
            matter most. Tell us what your family needs and we will help
            arrange the support.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              to="/contact"
              search={{ service: s.title }}
              className="btn btn-gold"
            >
              Request This Service
            </Link>

            <a
              href={whatsappLink(s.title)}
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
