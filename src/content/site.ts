import contactHeroAsset from "@/assets/personal-request-delivery.webp";
import termsHeroAsset from "@/assets/termsHero.webp";
import videoPosterAsset from "@/assets/videoPoster.webp";
import familyVideo from "@/assets/family-visit.mp4";
import visitFamiliesPhoto from "@/assets/hero-visit.webp";
import flowersNotePhoto from "@/assets/flowers-note.webp";
import teaPhoto from "@/assets/hands-tea.webp";
import homeCareAsset from "@/assets/homeCare.webp";
import homeSupportAsset from "@/assets/homeSupport.webp";
import aboutHeroAsset from "@/assets/aboutHero.webp";
import aboutStoryAsset from "@/assets/aboutStory.webp";
import servicesHeroAsset from "@/assets/servicesHero.webp";
import blogHeroAsset from "@/assets/blogHero.webp";
import privacyHeroAsset from "@/assets/privacyHero.webp";
import hospitalAsset from "@/assets/hospital.webp";
import familyAsset from "@/assets/family.webp";
import schoolAsset from "@/assets/school.webp";
import giftsAsset from "@/assets/gifts.webp";
import errandsAsset from "@/assets/errands.webp";
import propertyAsset from "@/assets/property.webp";
import bereavementAsset from "@/assets/bereavement-family-support.webp";
import occasionsAsset from "@/assets/occasions.webp";
import personalAsset from "@/assets/personal-request-delivery.webp";
import storyPostAsset from "@/assets/storyPost.webp";
import privacyPostAsset from "@/assets/privacyPost.webp";
import lossPostAsset from "@/assets/lossPost.webp";
import homelandAsset from "@/assets/homeland.webp";

export const photos = {
  contactHero: { src: contactHeroAsset, alt: "A visitor delivering groceries to a smiling older woman at home" },
  termsHero: { src: termsHeroAsset, alt: "A woman holding bags of food outdoors" },
  videoPoster: { src: videoPosterAsset, alt: "A smiling multigenerational family posing together" },
  familyVisit: { src: visitFamiliesPhoto, alt: "Three generations of African women together" },
  flowersNote: { src: flowersNotePhoto, alt: "A bouquet of soft pink flowers" },
  tea: { src: teaPhoto, alt: "A teapot pouring tea into a cup" },

  homeCare: { src: homeCareAsset, alt: "A team member checking a grocery receipt beside a basket of vegetables" },
  homeSupport: { src: homeSupportAsset, alt: "A family holding hands together indoors" },
  aboutHero: { src: aboutHeroAsset, alt: "Adults and children celebrating outdoors in traditional attire" },
  aboutStory: { src: aboutStoryAsset, alt: "A child hugging their mother at home" },
  servicesHero: { src: servicesHeroAsset, alt: "A family enjoying time together in colourful traditional clothing" },
  blogHero: { src: blogHeroAsset, alt: "A smiling young man holding books in a library" },
  privacyHero: { src: privacyHeroAsset, alt: "A mother and son sharing a hug indoors" },
  hospital: { src: hospitalAsset, alt: "A visitor sitting at the bedside of an older woman in hospital" },
  family: { src: familyAsset, alt: "A visitor sharing tea and laughter with an older man on his veranda" },
  school: { src: schoolAsset, alt: "A visitor sitting with a student at school with supplies on the table" },
  gifts: { src: giftsAsset, alt: "A woman receiving a gift box with flowers at her front door" },
  errands: { src: errandsAsset, alt: "A team member unpacking a basket of fresh groceries in a kitchen" },
  property: { src: propertyAsset, alt: "A team member photographing a house from the gate" },
  bereavement: { src: bereavementAsset, alt: "A visitor comforting an older woman beside a grave with white flowers" },
  occasions: { src: occasionsAsset, alt: "A family gathered outdoors for a celebration" },
  personal: { src: personalAsset, alt: "A visitor delivering a basket of groceries to an older woman at her door" },
  storyPost: { src: storyPostAsset, alt: "A smiling family sharing a joyful moment in traditional attire" },
  privacyPost: { src: privacyPostAsset, alt: "Family hands held together in a black and white photograph" },
  homeland: { src: homelandAsset, alt: "Rolling green tea fields and trees in Kericho, Kenya" },
  lossPost: { src: lossPostAsset, alt: "A family standing together outdoors in colourful attire" },
};

export const images = { familyVideo };

export const HOME_HERO = {
  eyebrow: "Diaspora concierge · Kenya",
  title: "When you can’t be there, we can.",
  tagline: "Your trusted hands back home.",
  highlights: ["All 47 counties", "Replies within 24 hours", "Personalised quotations"],
  lede: "Someone kind to sit with your mother, visit your child at school or look in on the house, when you cannot be there yourself. Made for Kenyans living, working or studying abroad.",
  primaryLabel: "Request a Service",
  secondaryLabel: "Chat on WhatsApp",
};

export const FOOTER = {
  eyebrow: "Back home",
  title: "Far away does not have to mean absent.",
  text: "Whatever is waiting for you back home, we can be there on your behalf, and tell you how it went.",
  tagline: "Your trusted hands back home",
  note: "We serve every county in Kenya and reply within 24 hours, by email or WhatsApp.",
  photoCredit: "Photograph: tea fields in Kericho, Kenya, by Ahero dala (CC BY-SA 4.0)",
  photoCreditUrl: "https://commons.wikimedia.org/wiki/File:Tea_farming_in_Kericho_03.JPG",
};

export const EMAIL = "hello@rootsnrunsconcierge.africa";
export const SERVICES_LABEL = "Services";
export const SERVICES_LINK_LABEL = "See services";
export const BRAND = "Roots & Runs Diaspora Concierge";
export const DISCLAIMER =
  "Our support is non-medical and does not replace professional healthcare or emergency services. School visits are arranged with parental authorisation and in line with each school’s policies. Roots & Runs serves Kenyans living outside Kenya.";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  tagline?: string;
  heading?: string;
  intro?: string[];
  lists?: { title: string; items: string[] }[];
  faqs?: { question: string; answer: string }[];
  note?: string;
};

export const SERVICES: Service[] = [
  {
    slug: "hospital-and-home-visits",
    tagline: "We sit beside them for you, with love.",
    title: "Hospital & Home Visits",
    summary:
      "When you cannot be there, we visit your loved one in hospital or at home, bring essentials and keep you updated.",
    image: photos.hospital.src,
    imageAlt: photos.hospital.alt,
    note: "Non-medical support only. Visits require permission and follow hospital or household rules.",
  },
  {
    slug: "family-check-ins",
    tagline: "We visit, so you are always close.",
    title: "Family Check-Ins",
    summary:
      "Thoughtful family check-in visits for parents, grandparents, relatives and loved ones across Kenya. Stay connected with the people who matter, wherever you are in the world.",
    image: photos.family.src,
    imageAlt: photos.family.alt,
    heading: "Someone to Check on the People You Love.",
    intro: [
      "Being miles away from home shouldn't mean being out of touch with the people who matter most. At Roots & Runs, we provide thoughtful family check-in visits for parents, grandparents, relatives and loved ones across Kenya. Whether you need someone to visit your elderly mother, spend time with your father, or simply check how a family member is doing, we are here to help. Our team makes personal visits, offers companionship, delivers requested essentials and takes time to listen. We provide you with an honest update after each visit, helping you stay connected and reassured even when you cannot be physically present.",
    ],
    lists: [
      {
        title: "What's Included",
        items: [
          "Scheduled visits to parents, grandparents and relatives.",
          "Friendly conversations and companionship.",
          "Checking on general wellbeing and living conditions.",
          "Grocery and essential-item deliveries.",
          "Assistance with simple errands where agreed.",
          "Updates through WhatsApp, photos and written reports.",
        ],
      },
    ],
    faqs: [
      {
        question: "Who can you visit on my behalf?",
        answer:
          "We can visit your parents, grandparents, siblings, relatives or other loved ones living in Kenya, subject to their consent and the agreed arrangements.",
      },
      {
        question: "Can I arrange regular visits?",
        answer:
          "Yes. You can arrange weekly, fortnightly, monthly or occasional visits depending on your family's needs.",
      },
      {
        question: "Will I receive feedback after the visit?",
        answer:
          "Yes. We provide updates through agreed communication channels, including WhatsApp messages, written summaries and photographs where appropriate and with consent.",
      },
      {
        question: "Can you purchase groceries or household essentials during the visit?",
        answer:
          "Yes. We can shop for and deliver agreed items. The shopping budget and delivery arrangements are confirmed beforehand.",
      },
      {
        question: "Do you provide nursing or medical care?",
        answer:
          "No. Our family check-ins are non-medical. We offer companionship and general wellbeing observations, not nursing, diagnosis or treatment.",
      },
    ],
    note:
      "Our family check-ins are non-medical and do not replace professional healthcare, nursing or emergency services. Visits and photographs are arranged with appropriate consent.",
  },
  {
    slug: "boarding-school-visits",
    tagline: "We show up for your child, in your place.",
    title: "Boarding School Visits",
    summary:
      "A familiar, friendly face on visiting day. We visit your child on your behalf, bring favourite treats and essentials, and send you a loving update, so your child feels remembered and you feel close. Arranged with your consent and in line with school rules.",
    image: photos.school.src,
    imageAlt: photos.school.alt,
    heading: "When your child is at boarding school and you cannot make it.",
    intro: [
      "Boarding school can be a wonderful season of growth, and it can also mean a long stretch between hugs. When work, distance or circumstances keep you from visiting, we step in as a warm, familiar face, so your child knows they are loved, remembered and never forgotten on visiting day.",
      "Every visit is arranged with your consent and in line with the school’s rules, always with your child’s comfort and dignity first.",
    ],
    lists: [
      {
        title: "What a visit can include",
        items: [
          "A friendly visit during the school’s official visiting hours",
          "Your card, handwritten note or personal message, delivered in person",
          "Favourite snacks, treats and approved essentials from your shopping list",
          "Toiletries, stationery, uniform items or other requested supplies, delivered as the school permits",
          "Pocket money or a contribution, handed over as agreed with you and the school",
          "A birthday or achievement surprise, such as a cake, a small gift or a card",
          "Helping your child join a video call with you, where the school allows",
          "Attending open days, prize-giving, sports days, concerts or parents’ meetings on your behalf, with photos and a summary where permitted",
          "A warm update after every visit: how your child looked, how they felt and what they shared with us",
        ],
      },
      {
        title: "Our child-safety commitments",
        items: [
          "We follow the school’s visitor rules and sign in as required",
          "We act only on your authorisation, and we never take a child off school grounds",
          "Visits take place in the areas the school designates for visitors",
          "We share photos only where you, the school and your child are comfortable",
          "We tell you straight away if anything concerns us",
        ],
      },
    ],
    note:
      "Our school visits are a friendly, supportive presence. We do not provide academic, medical or counselling services, we do not replace a parent or guardian, and we always work within each school’s policies.",
  },
  {
    slug: "gifts-and-celebrations",
    tagline:
      "We bring your love to their door. We celebrate on your behalf, and make it count.",
    title: "Gifts and Celebrations",
    summary:
      "Flowers, a cake, a hamper or a note in your own words, chosen around your budget and delivered on the day that matters. For birthdays, anniversaries, graduations, weddings, baby showers, thanksgiving, or simply because you miss them.",
    image: photos.gifts.src,
    imageAlt: photos.gifts.alt,
  },
  {
    slug: "errands-and-home-support",
    tagline: "We run it for you, so you can rest.",
    title: "Errands & Home Support",
    summary:
      "The everyday things that are hard to sort out from abroad: groceries, pharmacy collections where permitted, document deliveries, home checks, and supervising technicians, from a solar installation to new curtains or a full home makeover.",
    image: photos.errands.src,
    imageAlt: photos.errands.alt,
  },
  {
    slug: "property-checks",
    tagline: "We keep watch over your property, on your behalf.",
    title: "Property Checks",
    summary:
      "You worked hard for it. We look in on your home, rental, land or project, regularly or just once, and send photos and video so you can see for yourself how things stand.",
    image: photos.property.src,
    imageAlt: photos.property.alt,
    heading: "Peace of mind for what you have built back home.",
    intro: [
      "A house left empty, a rental you manage from afar, a plot of land or a building project still going up: all of it deserves a trusted pair of eyes. We visit on your behalf, on a schedule or whenever you ask, and send you a clear report.",
    ],
    lists: [
      {
        title: "What a visit can include",
        items: [
          "Inside and outside condition, with dated photos and video",
          "Signs of leaks, damp, pests or damage",
          "Locks, gates, fences and general security",
          "Water, electricity and utility checks",
          "Airing, light cleaning and clearing mail or deliveries",
          "Meeting tenants, caretakers or neighbours as agreed",
          "Construction progress updates and site visits",
          "Visual checks on your land, such as access and signs of encroachment",
          "Arranging and supervising repairs, cleaners or technicians",
        ],
      },
    ],
    note:
      "Our checks are visual and practical. We do not provide legal, valuation or land-registry services, and we are glad to point you to the right professionals when you need them.",
  },
  {
    slug: "bereavement-and-after-burial-visits",
    tagline: "We stand with your family, in your place.",
    title: "Bereavement & After-Burial Visits",
    summary:
      "When you could not travel for the funeral, we visit the family and the graveside for you, and afterwards tell you about it as someone who was there.",
    image: photos.bereavement.src,
    imageAlt: photos.bereavement.alt,
    heading: "When you could not be there to say goodbye.",
    intro: [
      "Distance, work, visas and flights do not always allow you to travel home for a funeral, and missing it can weigh heavily on the heart. We can be present on your behalf, with dignity and compassion, so your family knows you are with them.",
      "Every visit is arranged with the family’s consent and in line with their customs and wishes.",
    ],
    lists: [
      {
        title: "What we can do",
        items: [
          "Visit the bereaved family and sit with them on your behalf",
          "Visit the grave after the burial and lay flowers or a wreath for you",
          "Share photos or a short video update, if the family is comfortable",
          "Deliver your condolence card, handwritten note or personal message",
          "Bring food, groceries or essentials to the grieving household",
          "Hand over your contribution or support in person",
          "Mark memorials and anniversaries with a visit or flowers",
          "Oversee gravesite care or a headstone, as agreed",
        ],
      },
    ],
  },
  {
    slug: "small-event-planning",
    tagline: "Celebrate Together, Even When You Are Far Away.",
    title: "Small Event Planning",
    summary:
      "We help you plan and host small, intimate events in Kenya while you are abroad, coordinating the venue, décor, food, cake, gifts, guests and the day itself.",
    image: photos.occasions.src,
    imageAlt: photos.occasions.alt,
    heading: "Celebrate Together, Even When You Are Far Away.",
    intro: [
      "Some moments deserve more than a delivery. Whether it is your parents' 30th anniversary, a sister's bridal shower or a surprise birthday for someone who will never see it coming, Roots & Runs helps you plan and host small, intimate events in Kenya while you are abroad. You share your vision, budget and guest list, and we coordinate the details: the venue, décor, food, cake, gifts and the day itself. You receive updates throughout and photos or video from the celebration, so you feel part of it. Our events are designed for small gatherings, typically at a home, garden or restaurant, and are tailored to your family and traditions.",
    ],
    lists: [
      {
        title: "What's included",
        items: [
          "Anniversary celebrations, from intimate dinners to small family gatherings.",
          "Bridal showers, including themes, décor, games, refreshments and favours.",
          "Surprise birthday parties, with discreet planning and coordination with a trusted family contact.",
          "Venue sourcing and booking, or set-up at the family home.",
          "Décor, balloons, flowers, table settings and photo displays.",
          "Cake, catering, drinks and refreshments.",
          "Gift hampers, cards and personalised messages from you.",
          "Invitations and guest coordination through WhatsApp or other agreed channels.",
          "Coordination of vendors such as caterers, decorators, bakers and photographers.",
          "Live video call or recorded greetings arranged during the event, where possible.",
          "Photographs and video highlights shared after the event.",
          "Set-up and clean-up on the day.",
        ],
      },
      {
        title: "How it works",
        items: [
          "Share your idea: the occasion, date, location, approximate guest numbers, budget and any theme or preferences.",
          "Receive a plan and quotation covering the venue, décor, food, vendors and our coordination fee.",
          "Approve the plan and confirm the deposit and final details.",
          "We coordinate vendors, guests and logistics, and keep you updated with photos and progress.",
          "On the day, we manage set-up and run-through, and share photos, video and a short summary afterwards.",
        ],
      },
    ],
    faqs: [
      {
        question: "What types of small events can you organise?",
        answer: "We organise anniversaries, bridal showers, surprise birthdays and similar small family celebrations. If your occasion is not listed, send us the details and we will assess it as a personalised request.",
      },
      {
        question: "How many guests can you cater for?",
        answer: "Our events are designed for small gatherings. The maximum number depends on the venue, budget and type of event, and we confirm this during planning.",
      },
      {
        question: "Can you keep the event a surprise?",
        answer: "Yes. We work discreetly through a trusted contact you nominate, and we agree beforehand on what guests and vendors may be told so the surprise is protected.",
      },
      {
        question: "Do I need to be in Kenya for the event?",
        answer: "No. You can plan everything remotely. We can arrange a live video call, recorded messages or a video of the event so you can take part from abroad.",
      },
      {
        question: "Who pays the vendors?",
        answer: "The quotation sets out all costs, including vendors. Payment terms and any deposit are agreed before we confirm bookings, and we provide receipts where available.",
      },
      {
        question: "How far in advance should I book?",
        answer: "We recommend at least two to three weeks for small events and longer for peak periods such as December, Valentine's Day and wedding season. Shorter timelines are assessed individually.",
      },
      {
        question: "Do you provide alcohol, entertainment or large-scale events?",
        answer: "Our focus is small, private celebrations. Items such as entertainers or alcohol may be arranged through licensed vendors where lawful, and weddings or large events fall outside this service.",
      },
    ],
  },
  {
    slug: "personalised-requests",
    tagline: "Tell us what matters, and we will do it for you.",
    title: "Personalised Requests",
    summary:
      "Not every need fits a category, and that is perfectly fine. Tell us what would help and we will confirm whether we can arrange it safely, legally and professionally.",
    image: photos.personal.src,
    imageAlt: photos.personal.alt,
    heading: "Something else in mind?",
    intro: [
      "Whether you need us once or on an ongoing basis, we take time to understand your request and agree on support that suits your family.",
    ],
  },
];

export const NEEDS = [
  "Check in on a parent, grandparent, relative or friend",
  "Visit a loved one in hospital or during recovery",
  "Visit your child at boarding school, so they know you are thinking of them",
  "Deliver groceries, essentials or a thoughtful gift",
  "Handle errands, home checks or household arrangements",
  "Prepare your home before a visit or return",
  "Look in on your house, rental, land or building project",
  "Pay respects to a grieving family after a funeral you could not attend",
  "Plan and coordinate a small family celebration while you are abroad",
];

export const REASONS = [
  "A demanding work schedule or limited annual leave",
  "Visa, immigration or travel restrictions",
  "The cost or timing of a flight home",
  "Studies, exams or long hours abroad",
  "Time zones that make even a phone call hard to catch",
  "A season of illness, new parenthood or other commitments of your own",
];

export const STEPS = [
  {
    title: "Tell us what you need.",
    text:
      "Tell us who is on your mind, or what needs doing, and where and when. A single visit or a standing arrangement, both are welcome.",
  },
  {
    title: "We agree the plan.",
    text:
      "We listen first. Then we confirm that we can arrange it safely, legally and professionally, and agree the details, budget and schedule with you. For school visits, we also confirm the school’s visiting rules.",
  },
  {
    title: "We take care of it.",
    text:
      "Someone from our team visits, delivers, shops, supervises or simply sits with your loved one, with kindness and respect for your family’s privacy.",
  },
  {
    title: "You hear back.",
    text:
      "We tell you how it went, plainly and warmly, with photos or notes where appropriate. It is the next best thing to being in the room.",
  },
];

export const VALUES = [
  {
    title: "Warmth",
    text: "We look after your family the way we would want ours looked after.",
  },
  {
    title: "Trust and privacy",
    text: "We ask before we act, keep details confidential and vet every team member.",
  },
  {
    title: "Honesty",
    text: "We are clear about our limits. Our support is non-medical, and we give no legal, valuation or land-registry advice.",
  },
  {
    title: "Dignity and care",
    text: "We respect each family’s customs, and we take extra care when children are involved.",
  },
  {
    title: "Communication",
    text: "You hear from us before, during and after every visit, so you are never left wondering.",
  },
  {
    title: "Personal attention",
    text: "We stay small on purpose, so we know your family by name.",
  },
];

export const VETTING = [
  "We check their national ID.",
  "We take up references from people who know them well.",
  "We meet each person face to face.",
  "We brief and train them before their first visit.",
  "We ask them to sign a confidentiality agreement.",
  "We ask for police clearance (a Kenyan certificate of good conduct).",
  "We tell you the visitor’s name before they arrive.",
];

export const WHATSAPP_NUMBER = "+254 701 346 466";

export function whatsappLink(service = "a service") {
  return `https://wa.me/254701346466?text=${encodeURIComponent(
    `Hello Roots & Runs, I would like to enquire about ${service}. Please help me arrange a personalised quotation.`
  )}`;
}

export const TEAM_COPY = {
  name: "Roots & Runs",
  heading: "The team behind Roots & Runs",
  description:
    "A kind, dependable pair of hands for Kenyans living abroad. Get in touch at",
  questions: "Questions? Write to",
  storyTitle: "Care that brings home closer.",
  story:
    "Roots & Runs exists for the moments when distance makes it hard to be there. A visit, a thoughtful message or a helping hand can bring comfort to the people you love.",
  promise:
    "We do not replace family. We stand in for you, gently and faithfully.",
};
