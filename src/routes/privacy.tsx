
import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { EMAIL } from "@/content/site";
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
      image="/images/privacy-visit.jpg"
      imageAlt="An African woman making a caring visit to an elderly family member at home"
    >
      <section>
        <p>
          When you ask someone to visit the people you love, trust is everything. This page explains
          what Roots &amp; Runs Diaspora Concierge collects, why, and what we do with it. For our
          promises about visits themselves, read{" "}
          <Link to="/blog/$slug" params={{ slug: PRIVACY_POST }}>
            How we protect your family’s privacy
          </Link>
          .
        </p>
      </section>

      <section className="space-y-4">
        <h2>1. What you send us</h2>
        <p>When you start a request on this website, we store the details you type into the form:</p>
        <ul>
          <li>Your name, the country you live in, your email and, if you give it, your WhatsApp number</li>
          <li>Who you would like us to visit or what you would like done, and where in Kenya</li>
          <li>The service, preferred timing and budget, and anything else you choose to tell us</li>
          <li>Your confirmation that you are entitled to make the request</li>
        </ul>
        <p>
          If you write to us by email or WhatsApp, we also keep that conversation. Requests sent
          through the form are stored securely in our private enquiries database.
        </p>
      </section>

      <section className="space-y-4">
        <h2>2. How we use it</h2>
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
      </section>

      <section className="space-y-4">
        <h2>3. Photos, children and people we visit</h2>
        <p>
          We ask before we act. Visits to hospital patients and bereaved families happen only with
          the right permission. For school visits, we act only on a parent’s authorisation, follow
          the school’s rules, and share photos only where you, the school and your child are
          comfortable. We do not display photographs featuring children’s faces on this website.
        </p>
      </section>

      <section className="space-y-4">
        <h2>4. Visitor statistics &amp; cookies</h2>
        <p>
          Basic website visit statistics (pages visited, time on page, page speed and errors) are
          collected without cookies or identifying personal data. If you tick “Save my details as a
          draft” on the request form, your draft stays only in your own browser storage on your
          device and can be cleared at any time by unticking the box.
        </p>
        <p>
          The lettering on this website is loaded from Google Fonts. To deliver the font files,
          Google receives your IP address and basic browser details, as with any web request. Google
          Fonts sets no cookies.
        </p>
      </section>

      <section className="space-y-4">
        <h2>5. Your choices &amp; policy updates</h2>
        <p>
          You can ask us what we hold about you, ask us to correct it, or ask us to delete it. Write
          to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and we will reply within 24 hours.
        </p>
        <p>If we change this policy, we will update this page and the date at the top.</p>
      </section>
    </LegalPage>
  );
}
