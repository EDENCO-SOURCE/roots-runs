
import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { EMAIL } from "@/content/site";

const TITLE = "Terms of service — Roots & Runs Diaspora Concierge";
const DESCRIPTION =
  "The terms on which Roots & Runs arranges visits, deliveries, errands and property checks in Kenya for Kenyans living abroad.";

export const Route = createFileRoute("/terms")({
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
  component: Terms,
});

function Terms() {
  return (
    <LegalPage
      eyebrow="Terms"
      title="Terms of service"
      updated="15 December 2026"
      image="/images/terms-visit.jpg"
      imageAlt="An African woman making a caring home visit to an elderly family member"
    >
      <p>
        These terms explain, in plain words, how Roots &amp; Runs Diaspora Concierge works with
        you. By sending us a request, you agree to them.
      </p>

      <h2>Who we serve</h2>
      <p>
        Roots &amp; Runs serves Kenyans living, working or studying outside Kenya. We carry out
        requests in Kenya, across all counties.
      </p>

      <h2>How a request works</h2>
      <ul>
        <li>You tell us what you need, where and when.</li>
        <li>
          We confirm whether we can arrange it safely, legally and professionally, and agree the
          details, budget and schedule with you before anything is done.
        </li>
        <li>We carry out what was agreed, with kindness and respect for your family’s privacy.</li>
        <li>You receive a clear update afterwards, with photos or notes where appropriate.</li>
      </ul>
      <p>Sending a request does not commit you or us until the plan has been agreed.</p>

      <h2>Consent and authorisation</h2>
      <ul>
        <li>You confirm you have the right to make the request and to share the details you give us.</li>
        <li>
          Visits to hospital patients and bereaved families happen only with the right permission:
          yours, and the facility’s or family’s where needed.
        </li>
        <li>
          School visits are arranged with parental authorisation and in line with each school’s
          policies. We never take a child off school grounds.
        </li>
        <li>We follow the rules and customs of every place and family we visit.</li>
      </ul>

      <h2>What we do not do</h2>
      <ul>
        <li>
          Our support is non-medical and does not replace professional healthcare or emergency
          services.
        </li>
        <li>We do not give legal, valuation or land-registry advice. Property checks are visual and practical.</li>
        <li>
          We do not provide academic or counselling services, and we do not replace a parent,
          guardian, doctor or counsellor.
        </li>
        <li>We may decline a request we cannot arrange safely, legally and professionally.</li>
      </ul>

      <h2>Your part</h2>
      <ul>
        <li>Give us accurate details about the people, places and timing involved.</li>
        <li>Tell us about anything we should know to keep the visit safe and respectful.</li>
        <li>Let us know promptly if plans change.</li>
      </ul>

      <h2>Photos and updates</h2>
      <p>
        We share photos and video only where the people involved are comfortable, and we keep what
        you tell us private. See our <Link to="/privacy">privacy policy</Link>.
      </p>

      <h2>This website</h2>
      <p>
        The words and images on this website belong to Roots &amp; Runs. The blog offers general
        guidance, not professional advice.
      </p>

      <h2>Questions and changes</h2>
      <p>
        If we change these terms, we will update this page and the date at the top. Questions?
        Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
