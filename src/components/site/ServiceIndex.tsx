import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/content/site";

export function ServiceIndex() {
  return (
    <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((service) => (
        <article key={service.slug} className="group border-b border-forest/20 pb-7">
          <Link to="/services/$slug" params={{ slug: service.slug }} className="block">
            <div className="flex aspect-[3/2] w-full items-center justify-center overflow-hidden bg-sand">
              <img src={service.image} alt={service.imageAlt} width={1536} height={1024} loading="lazy" decoding="async" className="size-full object-contain" />
            </div>
            <h3 className="mt-6 font-display text-3xl font-bold leading-tight text-forest">
              {service.title}
            </h3>
            {service.tagline ? <p className="mt-3 text-sm font-normal italic text-forest/80">{service.tagline}</p> : null}
            <p className="mt-3 leading-relaxed text-muted-foreground">{service.summary}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-forest">
              Explore service <ArrowUpRight className="size-3.5" />
            </span>
          </Link>
        </article>
      ))}
    </div>
  );
}
