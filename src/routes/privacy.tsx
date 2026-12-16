import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { EMAIL, photos } from "@/content/site";
import { PRIVACY_POST } from "@/content/blog";

const TITLE = "Privacy policy — Roots & Runs Diaspora Concierge";
const DESCRIPTION =
  "What Roots & Runs collects when you send a request or visit this website, how we use it and how to reach us about it.";

export const Route = createFileRoute("/privacy")({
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
  component: Privacy,
});

function Privacy() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy policy"
      updated="15 December 2026"
      image={photos.privacyHero.src}
      imageAlt={photos.privacyHero.alt}
    >
      <p>
        When you ask someone to visit the people you love, trust is everything. This page explains
        what Roots &amp; Runs Diaspora Concierge collects, why, and what we do with it. For our
        promises about visits themselves, read{" "}
        <Link to="/blog/$slug" params={{ slug: PRIVACY_POST }}>
          How we protect your family’s privacy
        </Link>
        .
      </p>

      <h2>What you send us</h2>
      <p>When you start a request on this website, we store the details you type into the form:</p>
      <ul>
        <li>Your name, the country you live in, your email and, if you give it, your WhatsApp number</li>
        <li>Who you would like us to visit or what you would like done, and where in Kenya</li>
        <li>The service, preferred timing and budget, and anything else you choose to tell us</li>
        <li>Your confirmation that you are entitled to make the request</li>
      </ul>
      <p>
        If you write to us by email or WhatsApp, we also keep that conversation. Requests sent
        through the form are stored with Lovable, the company that hosts this website and its
        database for us.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To reply to you, agree a plan and carry out what you asked for</li>
        <li>To brief the team member who will visit, with only the details they need</li>
        <li>To send you an update after each visit</li>
      </ul>
      <p>
        What you tell us about your family stays with the people who need it to help you. We do not
        sell your information, and we do not share your information, photos or stories without
        permission.
      </p>

      <h2>Photos, children and people we visit</h2>
      <p>
        We ask before we act. Visits to hospital patients and bereaved families happen only with
        the right permission. For school visits, we act only on a parent’s authorisation, follow
        the school’s rules, and share photos only where you, the school and your child are
        comfortable.
      </p>

      <h2>Visitor statistics on this website</h2>
      <p>
        We use Lovable’s visitor analytics to understand how the website is used. It uses no
        cookies, stores nothing on your device, doesn’t keep IP addresses and doesn’t identify
        you. Lovable collects this data for us.{" "}
        <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">
          Lovable’s privacy policy
        </a>{" "}
        explains how it handles it.
      </p>
      <p>
        It records the pages visited, where visitors came from, their country, browser, operating
        system and device type, how long they stay, how fast pages load, errors, and which buttons
        and links are clicked. Detailed data is kept for 90 days and daily summaries for a year.
      </p>
      <p>
        We record clicks for every visitor, unless your browser sends a Global Privacy Control
        signal. We count basic visit statistics for every visitor: pages visited, time on page,
        page speed and errors. This uses no cookies and doesn’t identify you.
      </p>

      <h2>Cookies and other services</h2>
      <p>
        Our hosting provider sets one strictly necessary cookie. It makes sure every page you load
        comes from the same version of the site. It holds no information about you and expires
        within 7 days.
      </p>
      <p>
        The lettering on this website is loaded from Google Fonts. To deliver the font files,
        Google receives your IP address and basic browser details, as with any web request. Google
        Fonts sets no cookies.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us what we hold about you, ask us to correct it, or ask us to delete it. Write
        to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and we will reply within 24 hours.
      </p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update this page and the date at the top.</p>
    </LegalPage>
  );
}
