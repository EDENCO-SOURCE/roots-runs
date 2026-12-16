import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

export function LegalPage({
  eyebrow,
  title,
  updated,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  image: string;
  imageAlt: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        lede={`Last updated ${updated}`}
        image={image}
        imageAlt={imageAlt}
      />
      <div className="mx-auto max-w-3xl space-y-5 px-5 py-16 text-lg leading-relaxed text-foreground/85 md:px-12 md:py-24 [&_a]:text-forest [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-8 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:text-forest md:[&_h2]:text-4xl [&_li]:border-t [&_li]:border-forest/15 [&_li]:py-3">
        {children}
      </div>
    </>
  );
}
