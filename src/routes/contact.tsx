
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { RequestForm } from "@/components/site/RequestForm";
import { EMAIL, photos } from "@/content/site";
import { z } from "zod";

const TITLE = "Start a request — Roots & Runs Diaspora Concierge";
const DESCRIPTION =
  "Tell us who you would like us to look in on in Kenya, or what you would like taken care of. We reply within 24 hours.";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ service: z.string().optional() }),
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
  component: Contact,
});

function Contact() {
  const { service } = Route.useSearch();

  return (
    <>
      <PageHero
        eyebrow="Start a request"
        title="Let us be your hands back home."
        lede="Tell us who you would like us to look in on, or what you would like us to take care of. We would love to help."
        image={photos.contactHero.src}
        imageAlt={photos.contactHero.alt}
      />

      <section className="mx-auto grid max-w-[90rem] gap-14 px-5 py-20 md:px-12 md:py-28 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-24">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-gold-deep">Write to us</p>

          <a
            href={`mailto:${EMAIL}`}
            className="mt-4 block break-words font-display text-3xl text-forest underline-offset-4 hover:underline"
          >
            {EMAIL}
          </a>

          <ul className="mt-10 border-t border-forest/20 text-muted-foreground">
            <li className="border-b border-forest/20 py-4">
              Serving all counties in Kenya
            </li>
            <li className="border-b border-forest/20 py-4">
              We reply within 24 hours
            </li>
            <li className="border-b border-forest/20 py-4">
              Email and WhatsApp
            </li>
          </ul>

          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            In an emergency, please contact local emergency services or the
            hospital directly. Our support is non-medical.
          </p>
        </aside>

        <RequestForm
          key={service ?? ""}
          selectedService={service ?? ""}
        />
      </section>
    </>
  );
}
