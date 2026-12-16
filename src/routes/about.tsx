import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { EMAIL, VALUES, VETTING, photos } from "@/content/site";

const TITLE = "About — Roots & Runs Diaspora Concierge";
const DESCRIPTION =
  "A small, personal concierge service for Kenyans abroad. Our story, our name, our values and how we vet every team member.";

export const Route = createFileRoute("/about")({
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
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="We never replace family. We stand in for you, gently and faithfully."
        lede="Roots & Runs is a small, personal concierge service for Kenyans living, working or studying abroad. We add a personal touch to your support: a visit, a helping hand and thoughtful follow-through."
        image={photos.aboutHero.src}
        imageAlt={photos.aboutHero.alt}
      />

      <section className="mx-auto grid max-w-[90rem] gap-14 px-5 py-24 md:px-12 md:py-36 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-24">
        <Reveal className="aspect-[4/5] overflow-hidden lg:sticky lg:top-28 lg:self-start">
          <img
            src={photos.aboutStory.src}
            alt={photos.aboutStory.alt}
            width={3000}
            height={3750}
            loading="lazy"
            className="size-full object-cover"
          />
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow text-gold-deep">Our story</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-[1.06] text-forest md:text-6xl">
            It began with a photo of a cup of tea.
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Our founder, Ethel Andere, was working abroad when a call came to say her mother had
              been taken to hospital. Her leave request was refused, and the earliest flight she
              could afford was nine days away.
            </p>
            <p>
              The next afternoon, a friend from church sat with her mother, brought her soup, and
              sent a photo: her mother, sitting up, holding a cup of tea.
            </p>
          </div>
          <blockquote className="my-10 border-l-2 border-gold pl-6 font-display text-3xl italic leading-snug text-forest md:text-4xl">
            “That day taught me what money alone cannot do. I started Roots &amp; Runs so that no
            one has to wait nine days to feel close.”
          </blockquote>
          <Link
            to="/blog/$slug"
            params={{ slug: "why-we-started-roots-and-runs" }}
            className="btn btn-line-dark"
          >
            Read the full story <ArrowRight />
          </Link>

          <div className="mt-16 flex items-center gap-6 border-t border-forest/20 pt-10">
            <span
              aria-hidden
              className="grid size-20 shrink-0 place-items-center bg-forest font-display text-4xl italic text-gold"
            >
              E
            </span>
            <div>
              <p className="font-display text-2xl text-forest">Ethel Andere</p>
              <p className="text-muted-foreground">
                Founder, Roots &amp; Runs. Based in Kenya. Write to her anytime at{" "}
                <a href={`mailto:${EMAIL}`} className="text-forest underline underline-offset-4">
                  {EMAIL}
                </a>
                .
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-sand text-forest">
        <div className="mx-auto grid max-w-[90rem] md:grid-cols-2">
          <Reveal className="border-b border-forest/15 px-5 py-20 md:border-b-0 md:border-r md:px-12 md:py-28">
            <p className="eyebrow text-gold-deep">Our vision</p>
            <p className="mt-6 font-display text-4xl leading-tight md:text-5xl">
              To keep the threads between Kenyans abroad and home strong, warm and unbroken.
            </p>
          </Reveal>
          <Reveal delay={150} className="px-5 py-20 md:px-12 md:py-28">
            <p className="eyebrow text-gold-deep">Our mission</p>
            <p className="mt-6 font-display text-4xl leading-tight md:text-5xl">
              To be your trusted hands back home, showing up with warmth, care and respect for the
              people and places you love.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[90rem] px-5 py-24 md:px-12 md:py-36">
        <Reveal>
          <p className="eyebrow text-gold-deep">Core values</p>
          <h2 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.04] text-forest md:text-7xl">
            Small on purpose, so every request matters.
          </h2>
        </Reveal>
        <ul className="mt-14 grid border-t border-forest/20 md:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((v, i) => (
            <li key={v.title} className="border-b border-forest/20 md:border-r md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0">
              <Reveal delay={(i % 3) * 120} className="group h-full p-8 transition-colors duration-500 hover:bg-forest hover:text-cream">
                <span className="text-[0.65rem] font-medium tracking-[0.3em] text-gold-deep group-hover:text-gold">
                  0{i + 1}
                </span>
                <h3 className="mt-8 font-display text-3xl font-medium">{v.title}</h3>
                <p className="mt-3 leading-relaxed opacity-80">{v.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-sand">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-24 md:px-12 md:py-32 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow text-gold-deep">What makes us different</p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.06] text-forest md:text-6xl">
              You should never have to wonder who is at your family’s door.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Before anyone visits your family, every member of our team goes through these steps.
              And after every visit, you get a clear update, so you are never left wondering.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <ol>
              {VETTING.map((v, i) => (
                <li
                  key={v}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline border-t border-forest/20 py-5 text-lg last:border-b"
                >
                  <span className="font-display text-2xl text-gold-deep">{i + 1}</span>
                  {v}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
