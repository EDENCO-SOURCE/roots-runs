import { Link } from "@tanstack/react-router";
import { DISCLAIMER, EMAIL } from "@/content/site";
import { PRIVACY_POST } from "@/content/blog";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-cream">
      <div className="mx-auto max-w-[90rem] px-5 py-16 md:px-12 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Wordmark />
            <p className="mt-6 font-display text-2xl italic text-gold">
              Your trusted hands back home
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
              Serving all counties in Kenya. We reply within 24 hours, by email and WhatsApp.
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold">Explore</p>
            <ul className="mt-5 space-y-3 text-sm text-cream/85">
              <li><Link to="/about" className="hover:text-gold">About</Link></li>
              <li><Link to="/services" className="hover:text-gold">How we help</Link></li>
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
              <li><Link to="/privacy" className="hover:text-gold">Privacy policy</Link></li>
              <li><Link to="/terms" className="hover:text-gold">Terms of service</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold">Write to us</p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-5 block font-display text-2xl underline-offset-4 hover:underline"
            >
              {EMAIL}
            </a>
          </div>
        </div>
        <p className="mt-14 border-t border-cream/15 pt-8 text-xs leading-relaxed text-cream/60">
          {DISCLAIMER}
        </p>
        <p className="mt-4 text-xs text-cream/50">
          © 2026 Roots &amp; Runs Diaspora Concierge. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
