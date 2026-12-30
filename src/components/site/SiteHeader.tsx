
import { Link, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { SERVICES_LABEL } from "@/content/site";
import { Wordmark } from "./Wordmark";

const PAGES = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/our-team", label: "Our Team" },
  { to: "/services", label: SERVICES_LABEL },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/faqs", label: "FAQs" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const home = useLocation({
    select: (location) => location.pathname === "/",
  });

  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className={
        home
          ? "absolute inset-x-0 top-0 z-50 border-b border-cream/25 border-t border-cream/30 text-cream"
          : "fixed inset-x-0 top-0 z-50 border-b border-forest/15 border-t border-gold/35 bg-background text-forest"
      }
    >
      <div className="mx-auto flex h-20 max-w-[100rem] items-center justify-between gap-2 px-4 sm:gap-6 sm:px-5 md:h-24 md:px-12">
        <Link
          to="/"
          onClick={close}
          aria-label="Roots & Runs, home"
          className="shrink-0"
        >
          <Wordmark />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-7 xl:flex"
        >
          {PAGES.map((page) => (
            <Link
              key={page.label}
              to={page.to}
              activeOptions={{ exact: true }}
              activeProps={{
                className: home ? "text-gold" : "text-gold-deep",
              }}
              className={
                home
                  ? "py-3 text-sm font-medium tracking-[0.04em] transition-colors hover:text-gold"
                  : "py-3 text-sm font-medium tracking-[0.04em] transition-colors hover:text-gold-deep"
              }
            >
              {page.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          to="/contact"
          className={
            home
              ? "btn btn-line-light hidden !px-5 !py-3 xl:inline-flex"
              : "btn btn-forest hidden !px-5 !py-3 xl:inline-flex"
          }
        >
          Start a request
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          className={`inline-flex min-h-11 shrink-0 items-center gap-2 border px-3 py-2.5 text-sm font-medium xl:hidden ${
            home ? "border-cream/60" : "border-forest/30"
          }`}
        >
          {open ? (
            <X className="size-4" />
          ) : (
            <Menu className="size-4" />
          )}
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile navigation */}
      {open ? (
        <nav
          id="site-menu"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-forest/15 bg-background px-5 py-4 text-forest md:max-h-[calc(100dvh-6rem)] xl:hidden"
        >
          <ul>
            {PAGES.map((page) => (
              <li
                key={page.label}
                className="border-b border-forest/10 last:border-b-0"
              >
                <Link
                  to={page.to}
                  onClick={close}
                  activeOptions={{ exact: true }}
                  activeProps={{ className: "text-gold-deep" }}
                  className="block py-3.5 text-lg"
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            onClick={close}
            className="btn btn-forest mt-4 w-full"
          >
            Start a request
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
