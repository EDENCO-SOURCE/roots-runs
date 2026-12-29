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
      <div className="mx-auto max-w-4xl px-5 py-16 md:px-12 md:py-24">
        <div className="space-y-6 text-base leading-relaxed text-foreground/85 md:text-lg [&_a]:font-medium [&_a]:text-forest [&_a]:underline [&_a]:underline-offset-4 [&_h2]:border-b [&_h2]:border-forest/15 [&_h2]:pb-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-forest md:[&_h2]:text-3xl [&_li]:border-t [&_li]:border-forest/10 [&_li]:py-2.5 [&_section]:border [&_section]:border-forest/20 [&_section]:border-l-4 [&_section]:border-l-gold-deep [&_section]:bg-card [&_section]:p-6 [&_section]:md:p-8 [&_ul]:mt-3">
          {children}
        </div>
      </div>
    </>
  );
}
