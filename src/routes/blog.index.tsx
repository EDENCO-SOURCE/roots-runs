import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { CATEGORIES } from "@/content/blog";
import { EMAIL, photos } from "@/content/site";

import { postsOptions } from "@/lib/content.functions";
import { useSuspenseQuery } from "@tanstack/react-query";

const TITLE = "Blog — Roots & Runs Diaspora Concierge";
const DESCRIPTION =
  "Honest guidance for caring from a distance, written by the team who show up for your family in Kenya.";

export const Route = createFileRoute("/blog/")({
  loader: ({context}) => context.queryClient.ensureQueryData(postsOptions()).then(() => undefined),
  errorComponent: () => <p className="px-5 py-40">Blog posts could not be loaded. Please refresh to retry.</p>,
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
  component: Blog,
});

function Blog() {
  const {data:posts}=useSuspenseQuery(postsOptions());
  return (
    <>
      <PageHero
        eyebrow="The blog"
        title="Honest guidance for caring from a distance."
        lede="Written by the team who show up for your family in Kenya."
        image={photos.blogHero.src}
        imageAlt={photos.blogHero.alt}
      />

      <section className="mx-auto max-w-[90rem] px-5 py-20 md:px-12 md:py-28">
        <Reveal>
          <p className="eyebrow text-gold-deep">Start here</p>
        </Reveal>
        <ul className="mt-8 border-t border-forest/20">
          {posts.map((p, i) => (
            <li key={p.slug} className="border-b border-forest/20">
              <Reveal delay={i * 100}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="group grid gap-6 py-8 md:grid-cols-[4rem_minmax(0,1fr)] md:items-center md:gap-10 md:py-10"
                >
                  <span className="hidden font-display text-5xl text-gold md:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="eyebrow text-gold-deep">
                      {p.category} · {p.minutes} min
                    </p>
                    <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-forest transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">
                      {p.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                      {p.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-forest">
                      Read <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>

                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-sand">
        <div className="mx-auto grid max-w-[90rem] gap-14 px-5 py-20 md:px-12 md:py-28 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow text-gold-deep">Meet Ethel, our founder</p>
            <div className="mt-8 flex items-start gap-6">
              <span
                aria-hidden
                className="grid size-24 shrink-0 place-items-center bg-forest font-display text-5xl italic text-gold"
              >
                E
              </span>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Ethel started Roots &amp; Runs to be a kind, dependable pair of hands for Kenyans
                living abroad. Based in Kenya. Write to her anytime at{" "}
                <a href={`mailto:${EMAIL}`} className="text-forest underline underline-offset-4">
                  {EMAIL}
                </a>
                .
              </p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="eyebrow text-gold-deep">Find your situation</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <li key={c} className="border border-forest/40 px-4 py-2 text-forest">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Serving all counties in Kenya · We reply within 24 hours · Email and WhatsApp
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
