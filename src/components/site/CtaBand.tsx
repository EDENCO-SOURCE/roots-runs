import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { EMAIL } from "@/content/site";
import { Reveal } from "./Reveal";

export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-deep text-cream">
      <Reveal className="mx-auto max-w-[90rem] px-5 py-28 md:px-12 md:py-40">
        <p className="eyebrow text-gold">Contact</p>
        <h2 className="mt-5 max-w-4xl font-display text-5xl font-medium leading-[1.02] md:text-7xl">
          Let us be your hands back home.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/90">
          Tell us who you would like us to look in on, or what you would like us to take care of.
          We would love to help.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link to="/contact" className="btn btn-gold">
            Start a request <ArrowRight />
          </Link>
          <a href={`mailto:${EMAIL}`} className="btn btn-line-light !normal-case !tracking-normal">
            {EMAIL}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
