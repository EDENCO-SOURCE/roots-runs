import { STEPS, DISCLAIMER, VETTING } from "./site";

export const INFO_PAGES = {
  "how-it-works": {
    title: "How It Works",
    lede: "From your first message to a thoughtful update, you stay involved.",
    sections: STEPS.map((step) => ({
      title: step.title,
      text: step.text,
    })),
  },

  "trust-and-safety": {
    title: "Trust and Safety",
    lede: "Your family’s comfort, permission and privacy come first.",
    sections: [
      {
        title: "The right permission",
        text: DISCLAIMER,
      },
      {
        title: "People you can trust",
        text: VETTING.join(" "),
      },
      {
        title: "Thoughtful updates",
        text: "We agree the plan before acting, introduce the visitor, and share photos only with the necessary permission. Please do not send medical records, identity documents or sensitive details through the initial enquiry.",
      },
    ],
  },

  faqs: {
    title: "FAQs",
    lede: "A few answers before you ask us to be there.",
    sections: [
      {
        title: "Which areas of Kenya do you cover?",
        text: "We serve Nairobi and major towns, with other counties available by arrangement. Service availability depends on the location, nature of the request and logistical arrangements.",
      },
      {
        title: "Who can use Roots & Runs Diaspora Concierge services?",
        text: "Roots & Runs primarily serves Kenyans living, working or studying abroad who need reliable assistance with family visits, errands, property checks and other personal responsibilities in Kenya.",
      },
      {
        title: "How much do your services cost?",
        text: "Our pricing depends on the type of service, location, time required and additional expenses. We provide personalised quotations before proceeding.",
      },
      {
        title: "Can I arrange recurring services?",
        text: "Yes. We offer the option of arranging recurring visits and other ongoing assignments based on your requirements.",
      },
      {
        title: "Can you visit my child at school?",
        text: "With parental authorisation and the school’s permission. We follow visiting rules and never take a child off school grounds.",
      },
      {
        title: "Do you offer emergency or medical care?",
        text: DISCLAIMER,
      },
      {
        title: "What happens after I send a request?",
        text: "Once your request is saved, you receive a reference number. Our team reviews it, follows up by your chosen contact method and agrees a plan and personalised quotation with you.",
      },
      {
        title: "How do I request a service?",
        text: "You can submit a request through our website or contact us via WhatsApp. Share the service you need, location, preferred date and any special instructions.",
      },
      {
        title: "How do I make payment?",
        text: "Payment arrangements are communicated during the quotation and booking process. We confirm the agreed costs before undertaking an assignment.",
      },
      {
        title: "How will I know that the service has been completed?",
        text: "We provide updates through agreed communication channels. Depending on the service, these may include photographs, videos, written summaries and delivery confirmations.",
      },
      {
        title: "How far in advance should I book?",
        text: "We recommend booking as early as possible, particularly for school visits, special occasions, scheduled family visits and assignments outside major towns. Urgent requests can be assessed separately.",
      },
      {
        title: "Can I arrange services for different family members?",
        text: "Absolutely. You can arrange visits and other services for multiple relatives or properties, provided the arrangements are agreed in advance.",
      },
      {
        title: "How do you protect my family's privacy?",
        text: "We handle personal information with care, share updates only with authorised contacts and seek appropriate consent before taking or sharing photographs and videos.",
      },
      {
        title: "How do you handle photographs of children, patients and private gatherings?",
        text: "We take or share photographs and videos only with the consent of the authorised person and in line with the rules of the school, hospital or venue. We do not share images publicly without written permission.",
      },
      {
        title: "What payment methods do you accept? M-Pesa, Bank transfer",
        text: "We confirm the quotation and payment terms in writing before starting any assignment, and we provide receipts for money spent on your behalf where available.",
      },
      {
        title: "What is your cancellation and refund policy?",
        text: "Please tell us as early as possible if you need to cancel or change a request. [Business to confirm terms.] Costs already incurred, such as vendor deposits or purchased items, may be non-refundable, and we will explain this in the quotation.",
      },
      {
        title: "What are the limits of your responsibility?",
        text: "We act on the instructions and authorisation you give us and take reasonable care in carrying out each assignment. We do not provide medical, legal, engineering or financial advice, and we cannot guarantee outcomes that depend on third parties such as schools, hospitals, vendors or authorities.",
      },
      {
        title: "What happens if you cannot fulfil my request?",
        text: "We communicate any limitations before confirming an assignment. If circumstances change after confirmation, we contact you to discuss the available alternatives.",
      },
      {
        title: "How quickly will you respond to my enquiry?",
        text: "We aim to respond to enquiries within one to two business days through email or WhatsApp.",
      },
      {
        title: "Small Event Planning",
        text: "Celebrate Together, Even When You Are Far Away.",
      },
      {
        title: "What types of small events can you organise?",
        text: "We organise anniversaries, bridal showers, surprise birthdays and similar small family celebrations. If your occasion is not listed, send us the details and we will assess it as a personalised request.",
      },
      {
        title: "How many guests can you cater for?",
        text: "Our events are designed for small gatherings. The maximum number depends on the venue, budget and type of event, and we confirm this during planning.",
      },
      {
        title: "Can you keep the event a surprise?",
        text: "Yes. We work discreetly through a trusted contact you nominate, and we agree beforehand on what guests and vendors may be told so the surprise is protected.",
      },
      {
        title: "Do I need to be in Kenya for the event?",
        text: "No. You can plan everything remotely. We can arrange a live video call, recorded messages or a video of the event so you can take part from abroad.",
      },
      {
        title: "Who pays the vendors?",
        text: "The quotation sets out all costs, including vendors. Payment terms and any deposit are agreed before we confirm bookings, and we provide receipts where available.",
      },
      {
        title: "How far in advance should I book?",
        text: "We recommend at least two to three weeks for small events and longer for peak periods such as December, Valentine's Day and wedding season. Shorter timelines are assessed individually.",
      },
      {
        title: "Do you provide alcohol, entertainment or large-scale events?",
        text: "Our focus is small, private celebrations. Items such as entertainers or alcohol may be arranged through licensed vendors where lawful, and weddings or large events fall outside this service.",
      },

      // Hospital & Home Visits — wording taken from the approved service content document.
      {
        title: "Hospital & Home Visits",
        text: "A Caring Presence When You Cannot Be There.",
      },
      {
        title: "Can you visit someone in any hospital in Kenya?",
        text: "We can arrange visits across Kenya, subject to hospital visitation policies, access requirements and scheduling.",
      },
      {
        title: "Can you take food, clothes or personal items to the patient?",
        text: "Yes. We can deliver requested items, provided they comply with the hospital's requirements.",
      },
      {
        title: "Can you stay with the patient for several hours?",
        text: "Extended visits may be arranged depending on availability, the hospital's rules and the agreed service package.",
      },
      {
        title: "Will you communicate with the doctors on my behalf?",
        text: "We can assist with agreed administrative communication where authorised, but we do not provide medical advice or make clinical decisions.",
      },
      {
        title: "Can I arrange an urgent hospital visit?",
        text: "Yes. Contact us through WhatsApp or our request form. We will assess availability, location and urgency before confirming.",
      },

      // Boarding School Visits — wording taken from the approved service content document.
      {
        title: "Boarding School Visits",
        text: "A Familiar Face on Visiting Day.",
      },
      {
        title: "Can you visit any boarding school in Kenya?",
        text: "We can coordinate visits with schools across Kenya, subject to their policies, accessibility and approval.",
      },
      {
        title: "What information do you need from me?",
        text: "We need the school's name and location, your child's details, relevant school contact information, your authorisation and any special instructions required for the visit.",
      },
      {
        title: "Can you take gifts and personal items to my child?",
        text: "Yes. We can deliver approved gifts, snacks, toiletries, clothing and other permitted items.",
      },
      {
        title: "Will I receive pictures of my child?",
        text: "Where school rules and parental consent allow, we can share photographs or other agreed updates.",
      },
      {
        title: "Can you visit outside official visiting days?",
        text: "This depends entirely on the school's policies. We will confirm approval before arranging any visit.",
      },
      {
        title: "Can you visit more than once during a school term?",
        text: "Yes. You can arrange individual visits or a recurring visitation schedule.",
      },

      // Gifts & Celebrations — wording taken from the approved service content document.
      {
        title: "Gifts & Celebrations",
        text: "Make Every Special Moment Feel Close, Even From Miles Away.",
      },
      {
        title: "Can I order a gift while living abroad?",
        text: "Absolutely. You can place your request online or through WhatsApp, and we coordinate the arrangements in Kenya.",
      },
      {
        title: "Can I customise a gift hamper?",
        text: "Yes. Tell us what you would like included, your preferred budget and the recipient's preferences.",
      },
      {
        title: "Can you deliver on a specific date?",
        text: "Yes. We accept scheduled delivery requests, subject to location, availability and advance arrangements.",
      },
      {
        title: "Can you keep the gift a surprise?",
        text: "Yes. We can coordinate discreet deliveries and surprise arrangements where appropriate.",
      },
      {
        title: "Do you deliver outside Nairobi?",
        text: "We serve Nairobi and major towns, with other counties available by arrangement, subject to delivery availability, logistics and the nature of the requested items.",
      },
      {
        title: "Can I include a personal message?",
        text: "Yes. You can provide a message that we will include in a handwritten card or another agreed format.",
      },

      // Errands & Home Support — wording taken from the approved service content document.
      {
        title: "Errands & Home Support",
        text: "Everyday Things, Taken Care of Back Home.",
      },
      {
        title: "Can you run errands anywhere in Kenya?",
        text: "We serve Nairobi and major towns, with other counties available by arrangement, subject to the location, availability and feasibility of the requested assignment.",
      },
      {
        title: "Can you purchase items using my money?",
        text: "Yes. We agree on a shopping budget beforehand. You receive the relevant purchase details and receipts where available.",
      },
      {
        title: "Can you supervise a fundi working at my house?",
        text: "Yes. We can arrange visits to monitor agreed household repair or installation work and share progress updates.",
      },
      {
        title: "Can you organise a complete home makeover?",
        text: "We can help coordinate the process, source agreed items and supervise service providers. Larger projects require a separate scope and quotation.",
      },
      {
        title: "Can you collect documents on my behalf?",
        text: "Yes, where the issuing organisation permits an authorised representative to collect them. Appropriate authorisation and identification may be required.",
      },
      {
        title: "Do you provide emergency errands?",
        text: "Urgent requests can be assessed individually depending on the location, timing and availability of our team.",
      },

      // Property Checks — wording taken from the approved service content document.
      {
        title: "Property Checks",
        text: "Your Property Deserves Attention, Even When You Are Away.",
      },
      {
        title: "Can you inspect my property anywhere in Kenya?",
        text: "Yes. We coordinate property visits in Nairobi and major towns, and in other counties by arrangement, depending on accessibility and the nature of the assignment.",
      },
      {
        title: "Will I receive pictures and videos?",
        text: "Yes. We provide agreed photographic and video updates to help you understand the property's visible condition.",
      },
      {
        title: "Can you check on my rental property?",
        text: "Yes. We can arrange visits to observe the general condition of the property and document visible maintenance concerns.",
      },
      {
        title: "Can you monitor my construction project?",
        text: "Yes. We can arrange scheduled site visits, document visible progress and share observations. This is not a substitute for professional architectural, engineering or quantity-surveying inspections.",
      },
      {
        title: "Can you visit my property every month?",
        text: "Yes. We can arrange recurring visits depending on your preferred schedule and location.",
      },
      {
        title: "Can you collect rent from my tenants?",
        text: "This would need to be assessed separately, including the necessary authorisation, accountability and agreed payment-handling arrangements. Our standard property checks do not automatically include rent collection. Where rent or other payments are handled by agreement, we work only with written authorisation and provide receipts and records.",
      },
      {
        title: "Can you arrange repairs if you discover a problem?",
        text: "Yes. With your approval, we can help coordinate suitable technicians or service providers and provide progress updates.",
      },

      // Bereavement & After-Burial Visits — wording taken from the approved service content document.
      {
        title: "Bereavement & After-Burial Visits",
        text: "When You Cannot Travel Home to Say Goodbye.",
      },
      {
        title: "Can you attend a funeral on my behalf?",
        text: "Where arrangements and timing permit, we can arrange representation and attendance at a funeral or memorial gathering. We represent you and your family; we do not organise or manage the funeral itself.",
      },
      {
        title: "Can you visit the grave of my loved one?",
        text: "Yes. We can arrange graveside visits, pay respects and place flowers or other agreed tributes.",
      },
      {
        title: "Can you deliver a condolence message to the family?",
        text: "Yes. You can provide a personal message, which we can communicate respectfully to the family.",
      },
      {
        title: "Can you share photographs or videos of the graveside visit?",
        text: "Yes, where appropriate and with consideration for the family's privacy and wishes.",
      },
      {
        title: "Can you arrange a visit on the anniversary of someone's passing?",
        text: "Yes. We can coordinate scheduled remembrance visits and agreed tributes.",
      },
      {
        title: "Do you handle funeral arrangements?",
        text: "Our service is limited to visitation and representation on your behalf, and we do not organise or manage funerals. Any additional funeral coordination must be separately discussed and agreed.",
      },

      // Personalised Requests — wording taken from the approved service content document.
      {
        title: "Personalised Requests",
        text: "If It Matters to You, Let's Find a Way to Help.",
      },
      {
        title: "What if my request is not listed on your website?",
        text: "You can still contact us. We assess personalised requests individually.",
      },
      {
        title: "Can I request several services at once?",
        text: "Yes. We can combine different assignments into one coordinated service plan.",
      },
      {
        title: "Do you accept requests from outside Kenya?",
        text: "Yes. Our services are designed for Kenyans living, working or studying abroad who need assistance back home.",
      },
      {
        title: "Are there services you cannot provide?",
        text: "Yes. We do not undertake illegal, unsafe, unethical or unauthorised activities. We will explain if a request falls outside our scope.",
      },
      {
        title: "How do I get a quotation for a personalised request?",
        text: "Submit your request through our website or contact us on WhatsApp. We will discuss the details and prepare a quotation.",
      },
    ],
  },

  "packages-and-quotations": {
    title: "Packages and Quotations",
    lede: "Support shaped around your family, not a fixed price list.",
    sections: [
      {
        title: "One-off support",
        text: "For a visit, delivery, property check or a moment that matters. Tell us what you need, where and when.",
      },
      {
        title: "Ongoing support",
        text: "For regular family check-ins, property visits or practical errands. We agree the frequency and scope with you.",
      },
      {
        title: "Your personalised quotation",
        text: "Send an enquiry or chat on WhatsApp. We review your needs, confirm local availability and permissions, then share a written quotation. You can ask questions or request changes before accepting. No service is confirmed simply by submitting the form.",
      },
    ],
  },
} as const;

export const FORM_COPY = {
  steps: ["Contact details", "Service requirements", "Final review"],
  next: "Continue",
  back: "Back",
  send: "Send request",
  sending: "Sending…",
  consent:
    "I confirm I have the right to make this request, and agree that Roots & Runs may use these details to arrange it and reply to me.",
  success: "Thank you. Your request is with us.",
  failure:
    "Your request was not saved. Your details are still here; please try again, or contact us directly.",
  review:
    "Please check your details before sending. You can go back to make changes.",
  saveDetails: "Save my details as a draft on this device",
};

export const STAFF_COPY = {
  title: "Staff dashboard",
  lede: "Private enquiry management and website content.",
  signedOut:
    "Sign in with an authorised staff account to manage enquiries. Administrator account creation has been skipped until a confirmed email is supplied.",
  denied: "No administrator access is assigned to this account.",
};

export const PRIVACY_SETUP = {
  title: "Storage, access and retention",
  text: "Website form enquiries are stored in Lovable Cloud in a private requests table. Public visitors cannot read them. Authorised administrators can review and manage them through the staff dashboard. The client is the intended owner of the website and service accounts; account access and handover still require confirmation. The enquiry retention period has not yet been confirmed, so no automatic deletion schedule has been enabled. Contact us to request access, correction or deletion.",
};

export const FORM_FIELDS = [
  { key: "fullName", label: "Your name", step: 0 },
  { key: "country", label: "Country you live in", step: 0 },
  { key: "email", label: "Email (put your best active email)", step: 0 },
  { key: "whatsapp", label: "WhatsApp number (with country code)", step: 0 },
  { key: "whoToVisit", label: "Who should we visit, or what needs doing?", step: 1 },
  { key: "location", label: "Location in Kenya", step: 1 },
  { key: "service", label: "Service needed", step: 1 },
  { key: "timing", label: "Preferred timing", step: 1 },
  { key: "budget", label: "Budget (optional)", step: 1 },
  { key: "details", label: "Anything else we should know (optional)", step: 1 },
] as const;

export const STAFF_UI = {
  signIn: "Sign in with Google",
  signInFailed: "Sign-in did not complete. Please try again.",
  signOut: "Sign out",
  signedInAs: "Signed in as",
  loading: "Loading…",
  loadFailed: "This could not be loaded. Please refresh and try again.",
  tabs: {
    enquiries: "Enquiries",
    content: "Website content",
  },
  allStatuses: "All statuses",
  filter: "Show",
  none: "No enquiries here yet.",
  more: "Show more",
  of: "of",
  test: "Test",
  statuses: {
    new: "New",
    assigned: "Assigned",
    "following-up": "Following up",
    quoted: "Quoted",
    closed: "Closed",
  },
  decisions: {
    pending: "Pending",
    accepted: "Accepted",
    declined: "Declined",
  },
  fields: {
    status: "Status",
    assigned: "Assigned to",
    followUp: "Follow-up notes",
    quotation: "Quotation",
    decision: "Client decision",
    email: "Email",
    whatsapp: "WhatsApp",
    replyBy: "Reply by",
    country: "Country",
    who: "Who or what",
    location: "Location in Kenya",
    timing: "Preferred timing",
    budget: "Budget",
    details: "Details",
    received: "Received",
  },
  save: "Save",
  saving: "Saving…",
  saved: "Saved.",
  saveFailed: "Not saved. Please try again.",
  content: {
    newItem: "New item",
    startFrom: "Start from an existing page",
    choose: "Choose…",
    kind: "Type",
    service: "Service",
    blog: "Blog post",
    slug: "Web address name",
    slugHint:
      "Lowercase words joined by hyphens. Using the name of an existing page replaces its wording.",
    title: "Title",
    summary: "Short summary",
    body: "Main text (leave a blank line between paragraphs)",
    image: "Photo link",
    imageHint:
      "Leave empty to keep the current photograph. Use only real, source-verified photographs.",
    imageAlt: "Photo description",
    source: "Photo source",
    published: "Published on the website",
    draft: "Draft",
    live: "Published",
    edit: "Edit",
    remove: "Delete",
    confirmRemove: "Delete this item? The page returns to its original wording.",
    none: "No edited content yet.",
    cancel: "Cancel",
  },
} as const;
