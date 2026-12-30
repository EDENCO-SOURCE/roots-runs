
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, HeartHandshake, LockKeyhole } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { VETTING } from "@/content/site";

const TITLE = "Our Team — Roots & Runs Diaspora Concierge";
const DESCRIPTION =
  "Meet the Roots & Runs team and learn how we select, verify and prepare the people entrusted with supporting your loved ones and responsibilities in Kenya.";

export const Route = createFileRoute("/our-team")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
    ],
  }),
  component: OurTeamPage,
});

function OurTeamPage() {
  return (
    <>
      {/* Page introduction */}
      <section className="bg-sand px-5 pb-16 pt-32 text-forest md:px-12 md:pb-24 md:pt-40">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="eyebrow text-gold-deep">
              Roots &amp; Runs Diaspora Concierge
            </p>

            <h1 className="mt-5 max-w-4xl font-display text-5xl font-medium leading-[1.04] md:text-7xl">
              The people behind your trusted hands back home.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-forest/75 md:text-xl">
              Distance should never mean that the people you love feel
              forgotten. Meet the team committed to serving families
              with warmth, professionalism, compassion and respect.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Team photograph and introduction */}
      <section className="bg-white px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <figure className="overflow-hidden">
              <img
                src="/images/roots-runs-team.jpg"
                alt="The Roots & Runs Concierge team together in branded uniforms"
                width={1600}
                height={1000}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover md:aspect-[16/9]"
              />
              <figcaption className="bg-forest px-5 py-4 text-sm text-cream/85">
                One team. One commitment: caring for the people and
                responsibilities that matter to you.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="mt-12 max-w-3xl">
            <p className="eyebrow text-gold-deep">Who we are</p>

            <h2 className="mt-4 font-display text-3xl font-medium text-forest md:text-5xl">
              Care that brings home closer.
            </h2>

            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Roots &amp; Runs exists for the moments when distance makes
                it difficult to be there. A visit, a thoughtful message
                or a helping hand can bring comfort to the people you love.
              </p>

              <p>
                Our team understands that every family is different.
                We approach every assignment with kindness, discretion
                and respect for the people, homes and responsibilities
                entrusted to us.
              </p>

              <p className="font-medium text-forest">
                We do not replace family. We stand in for you,
                gently and faithfully.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Staff vetting */}
      <section className="bg-forest px-5 py-16 text-cream md:px-12 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-gold">
              Trust and accountability
            </p>

            <h2 className="mt-5 font-display text-4xl font-medium leading-tight md:text-5xl">
              How we select and prepare our team.
            </h2>

            <p className="mt-7 text-lg leading-relaxed text-cream/80">
              We understand that allowing someone into your loved
              one's home or trusting them with an important
              responsibility requires confidence.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-cream/80">
              That is why we take staff selection, verification
              and preparation seriously. Our process is designed
              to promote accountability and give families greater
              confidence in the people representing us.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <div className="border-t border-cream/20">
              {VETTING.map((item, index) => (
                <div
                  key={item}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-b border-cream/20 py-5"
                >
                  <span className="font-display text-2xl text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="leading-relaxed text-cream/90">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Privacy commitments */}
      <section className="bg-sand px-5 py-16 text-forest md:px-12 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="eyebrow text-gold-deep">
              Your family's privacy
            </p>

            <h2 className="mt-5 max-w-3xl font-display text-4xl font-medium md:text-5xl">
              Trust means protecting what matters most.
            </h2>

            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-forest/75">
              We recognise that family visits, personal information
              and private responsibilities require sensitivity.
              We handle the information entrusted to us with care
              and discretion.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <Reveal className="border-t border-forest/20 bg-white p-6 md:p-8">
              <ShieldCheck className="size-8 text-gold-deep" />

              <h3 className="mt-5 font-display text-2xl font-medium">
                Confidentiality
              </h3>

              <p className="mt-3 leading-relaxed text-muted-foreground">
                Team members receive only the information they need
                to carry out their assigned responsibilities.
                Family details are treated confidentially.
              </p>
            </Reveal>

            <Reveal delay={100} className="border-t border-forest/20 bg-white p-6 md:p-8">
              <HeartHandshake className="size-8 text-gold-deep" />

              <h3 className="mt-5 font-display text-2xl font-medium">
                Permission first
              </h3>

              <p className="mt-3 leading-relaxed text-muted-foreground">
                We seek appropriate permission before visits and
                respect the rules of homes, hospitals and schools.
                Photographs and personal stories are not shared
                without permission.
              </p>
            </Reveal>

            <Reveal delay={200} className="border-t border-forest/20 bg-white p-6 md:p-8">
              <LockKeyhole className="size-8 text-gold-deep" />

              <h3 className="mt-5 font-display text-2xl font-medium">
                Responsible access
              </h3>

              <p className="mt-3 leading-relaxed text-muted-foreground">
                We handle personal information responsibly and
                limit access to what is necessary for the
                requested service.
              </p>
            </Reveal>
          </div>

          <Reveal className="mt-10">
            <Link
              to="/privacy"
              className="btn btn-line-dark"
            >
              Read our full Privacy Policy <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <p className="eyebrow text-gold-deep">
              Your trusted hands back home
            </p>

            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-forest md:text-6xl">
              Far away does not have to mean absent.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              When you need someone dependable in Kenya, we are
              here to help you stay connected to the people
              and places that matter.
            </p>

            <Link to="/contact" className="btn btn-forest mt-9">
              Talk to our team <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

