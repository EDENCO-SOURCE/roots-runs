import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-background text-forest">
      <div className="mx-auto grid max-w-[100rem] lg:min-h-[40rem] lg:grid-cols-2">
        <div className="hero-rise flex items-center px-5 pb-16 pt-36 md:px-12 md:pb-20 md:pt-44 lg:py-44">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-4 text-gold-deep">
              <span aria-hidden="true" className="block h-px w-9 bg-gold-deep" />
              {eyebrow}
            </p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[1.02] tracking-[-0.025em] md:text-7xl">
              {title}
            </h1>
            {lede ? (
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">{lede}</p>
            ) : null}
            {children}
          </div>
        </div>
        <div className="aspect-[4/3] overflow-hidden bg-sand lg:aspect-auto lg:min-h-[40rem]">
          <img
            src={image}
            alt={imageAlt}
            width={1200}
            height={1400}
            fetchPriority="high"
            className="size-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
