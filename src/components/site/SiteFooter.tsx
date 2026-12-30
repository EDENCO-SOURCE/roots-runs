import { Link } from "@tanstack/react-router";
import { DISCLAIMER, EMAIL, FOOTER, SERVICES_LABEL, photos, whatsappLink, WHATSAPP_NUMBER } from "@/content/site";
import { PRIVACY_POST } from "@/content/blog";
import { Wordmark } from "./Wordmark";
import { Reveal } from "./Reveal";

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-forest-deep text-cream">
        <img
          src={photos.homeland.src}
          alt=""
          width={1920}
          height={960}
          loading="lazy"
          decoding="async"
          className="footer-photo absolute inset-0 z-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 z-10 bg-forest-deep/70" aria-hidden="true" />
      <div className="relative z-20 min-h-[22rem] md:min-h-[30rem]">
        <div className="relative z-20 mx-auto flex min-h-[22rem] max-w-[90rem] items-end px-5 py-12 md:min-h-[30rem] md:px-12 md:py-16">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-gold">{FOOTER.eyebrow}</p>
            <p className="mt-4 font-display text-4xl leading-tight text-cream md:text-6xl">
              {FOOTER.title}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/90 md:text-lg">
              {FOOTER.text}
            </p>
          </Reveal>
        </div>
      </div>
      <div className="relative z-20 mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <Wordmark />
            <p className="mt-6 font-display text-2xl italic text-gold">
              {FOOTER.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
              {FOOTER.note}
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold">Explore</p>
            <ul className="mt-5 space-y-3 text-sm text-cream/85">
              <li><Link to="/about" className="hover:text-gold">About</Link></li>
              <li><Link to="/services" className="hover:text-gold">{SERVICES_LABEL}</Link></li>
              <li><Link to="/how-it-works" className="hover:text-gold">How It Works</Link></li>
              <li><Link to="/packages-and-quotations" className="hover:text-gold">Packages and Quotations</Link></li>
              <li><Link to="/faqs" className="hover:text-gold">FAQs</Link></li>
              <li><Link to="/blog" className="hover:text-gold">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-gold">Start a request</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold">Trust</p>
            <ul className="mt-5 space-y-3 text-sm text-cream/85">
              <li>
                <Link to="/blog/$slug" params={{ slug: PRIVACY_POST }} className="hover:text-gold">
                  How we protect your family’s privacy
                </Link>
              </li>
              <li><Link to="/trust-and-safety" className="hover:text-gold">Trust and Safety</Link></li>
              <li><Link to="/privacy" className="hover:text-gold">Privacy policy</Link></li>
              <li><Link to="/terms" className="hover:text-gold">Terms of service</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold">Write to us</p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-5 block break-words font-display text-xl underline-offset-4 hover:underline"
            >
              {EMAIL}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mt-4 block text-sm underline">Chat on WhatsApp · {WHATSAPP_NUMBER}</a>
          </div>
        </div>
        <p className="mt-14 border-t border-cream/15 pt-8 text-xs leading-relaxed text-cream/60">
          {DISCLAIMER}
        </p>
        <p className="mt-4 text-xs text-cream/50">
          <a href={FOOTER.photoCreditUrl} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
            {FOOTER.photoCredit}
          </a>
        </p>
        <p className="mt-2 text-xs text-cream/50">
          © 2026 Roots &amp; Runs Diaspora Concierge. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
