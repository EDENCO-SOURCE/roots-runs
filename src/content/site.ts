import contactHeroAsset from "@/assets/contactHero.webp.asset.json";
import termsHeroAsset from "@/assets/termsHero.webp.asset.json";
import videoPosterAsset from "@/assets/videoPoster.webp.asset.json";
import familyVideo from "@/assets/family-visit.mp4";
import visitFamiliesPhoto from "@/assets/hero-visit.webp";
import flowersNotePhoto from "@/assets/flowers-note.webp";
import teaPhoto from "@/assets/hands-tea.webp";
import homeCareAsset from "@/assets/homeCare.webp.asset.json";
import homeSupportAsset from "@/assets/homeSupport.webp.asset.json";
import aboutHeroAsset from "@/assets/aboutHero.webp.asset.json";
import aboutStoryAsset from "@/assets/aboutStory.webp.asset.json";
import servicesHeroAsset from "@/assets/servicesHero.webp.asset.json";
import blogHeroAsset from "@/assets/blogHero.webp.asset.json";
import privacyHeroAsset from "@/assets/privacyHero.webp.asset.json";
import hospitalAsset from "@/assets/hospital.webp.asset.json";
import familyAsset from "@/assets/family.webp.asset.json";
import schoolAsset from "@/assets/school.webp.asset.json";
import giftsAsset from "@/assets/gifts.webp.asset.json";
import errandsAsset from "@/assets/errands.webp.asset.json";
import propertyAsset from "@/assets/property.webp.asset.json";
import bereavementAsset from "@/assets/bereavement.webp.asset.json";
import occasionsAsset from "@/assets/occasions.webp.asset.json";
import personalAsset from "@/assets/personal.webp.asset.json";
import storyPostAsset from "@/assets/storyPost.webp.asset.json";
import privacyPostAsset from "@/assets/privacyPost.webp.asset.json";
import lossPostAsset from "@/assets/lossPost.webp.asset.json";

export const photos = {
  contactHero: { src: contactHeroAsset.url, alt: "A volunteer holding a baby at the Lagos Food Bank" },
  termsHero: { src: termsHeroAsset.url, alt: "A woman holding bags of food outdoors" },
  videoPoster: { src: videoPosterAsset.url, alt: "A smiling multigenerational family posing together" },
  familyVisit: { src: visitFamiliesPhoto, alt: "Three generations of African women together" },
  flowersNote: { src: flowersNotePhoto, alt: "A bouquet of soft pink flowers" },
  tea: { src: teaPhoto, alt: "A teapot pouring tea into a cup" },

  homeCare: { src: homeCareAsset.url, alt: "A woman helping a senior man with groceries at home" },
  homeSupport: { src: homeSupportAsset.url, alt: "A family holding hands together indoors" },
  aboutHero: { src: aboutHeroAsset.url, alt: "Adults and children celebrating outdoors in traditional attire" },
  aboutStory: { src: aboutStoryAsset.url, alt: "A child hugging their mother at home" },
  servicesHero: { src: servicesHeroAsset.url, alt: "A family enjoying time together in colourful traditional clothing" },
  blogHero: { src: blogHeroAsset.url, alt: "A smiling young man holding books in a library" },
  privacyHero: { src: privacyHeroAsset.url, alt: "A mother and son sharing a hug indoors" },
  hospital: { src: hospitalAsset.url, alt: "Volunteers offering practical support to an older person outdoors" },
  family: { src: familyAsset.url, alt: "A smiling senior Samburu woman wearing traditional beadwork in Kenya" },
  school: { src: schoolAsset.url, alt: "A student holding a laptop outside a building" },
  gifts: { src: giftsAsset.url, alt: "A customer receiving a delivery at home" },
  errands: { src: errandsAsset.url, alt: "A woman in traditional dress selling fresh tomatoes at a market" },
  property: { src: propertyAsset.url, alt: "A senior woman sitting outside a village home" },
  bereavement: { src: bereavementAsset.url, alt: "Women and a child gathered together in traditional attire indoors" },
  occasions: { src: occasionsAsset.url, alt: "A family gathered outdoors for a celebration" },
  personal: { src: personalAsset.url, alt: "A smiling team volunteering together outdoors" },
  storyPost: { src: storyPostAsset.url, alt: "A smiling family sharing a joyful moment in traditional attire" },
  privacyPost: { src: privacyPostAsset.url, alt: "Family hands held together in a black and white photograph" },
  lossPost: { src: lossPostAsset.url, alt: "A family standing together outdoors in colourful attire" },
};

export const images = { familyVideo };

export const HOME_HERO = {
  eyebrow: "Diaspora concierge · Kenya",
  title: "Your trusted hands back home.",
  lede: "Warm, dependable support for the people and responsibilities you love in Kenya. Created exclusively for Kenyans living, working or studying abroad.",
  primaryLabel: "Request support",
  secondaryLabel: "Explore our services",
};

export const EMAIL = "hello@rootsandruns.africa";
export const BRAND = "Roots & Runs Diaspora Concierge";
export const DISCLAIMER =
  "Our support is non-medical and does not replace professional healthcare or emergency services. School visits are arranged with parental authorisation and in line with each school’s policies. Roots & Runs serves Kenyans living outside Kenya.";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  heading?: string;
  intro?: string[];
  lists?: { title: string; items: string[] }[];
  note?: string;
};

export const SERVICES: Service[] = [
  {
    slug: "hospital-and-home-visits",
    title: "Hospital & Home Visits",
    summary:
      "Gentle companionship and thoughtful essentials such as food, clothing, flowers or a card, arranged with the necessary permission and in line with facility rules. Non-medical support only.",
    image: photos.hospital.src,
    imageAlt: photos.hospital.alt,
  },
  {
    slug: "family-check-ins",
    title: "Family Check-Ins",
    summary:
      "One-off or scheduled visits for parents, grandparents and relatives, with friendly company, grocery deliveries and a warm update on how the visit went.",
    image: photos.family.src,
    imageAlt: photos.family.alt,
  },
  {
    slug: "boarding-school-visits",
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
    note: "Our school visits are a friendly, supportive presence. We do not provide academic, medical or counselling services, we do not replace a parent or guardian, and we always work within each school’s policies.",
  },
  {
    slug: "gifts-and-deliveries",
    title: "Gifts & Deliveries",
    summary:
      "Flowers, cakes, personalised hampers and handwritten notes, sourced around your budget, location and timing. For birthdays, anniversaries, thanksgiving, or simply when you miss them.",
    image: photos.gifts.src,
    imageAlt: photos.gifts.alt,
  },
  {
    slug: "errands-and-home-support",
    title: "Errands & Home Support",
    summary:
      "Groceries, pharmacy collections where permitted, document deliveries, home checks, and supervising technicians, from a solar installation to new curtains or a full home makeover.",
    image: photos.errands.src,
    imageAlt: photos.errands.alt,
  },
  {
    slug: "property-checks",
    title: "Property Checks",
    summary:
      "Regular or one-off checks on your home, rental, land or project, with a clear photo and video report so you always know how things stand.",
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
    note: "Our checks are visual and practical. We do not provide legal, valuation or land-registry services, and we are glad to point you to the right professionals when you need them.",
  },
  {
    slug: "bereavement-and-after-burial-visits",
    title: "Bereavement & After-Burial Visits",
    summary:
      "For funerals you could not attend: a gentle visit to the family, a visit to the graveside, and a heartfelt update from someone who was there for you.",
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
    slug: "special-occasions",
    title: "Special Occasions",
    summary:
      "Tell us what would bring joy to your loved one and we will help make it happen, with care and attention to every detail.",
    image: photos.occasions.src,
    imageAlt: photos.occasions.alt,
    heading: "Celebrate the moments that matter, even from afar.",
    lists: [
      {
        title: "We can help with",
        items: [
          "Baby showers for loved ones back home",
          "Birthdays and anniversaries, at home or at boarding school",
          "Graduations, prize days and achievements",
          "Back-to-school and end-of-term surprises for your child",
          "Weddings and family celebrations",
          "Thoughtful surprises and personalised messages",
        ],
      },
    ],
  },
  {
    slug: "personalised-requests",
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
    text: "Share who you would like us to look in on, or what you want taken care of, along with the location, timing and any preferences. One-off or ongoing, we are happy to help.",
  },
  {
    title: "We agree the plan.",
    text: "We take time to understand your request, confirm that we can arrange it safely, legally and professionally, and agree the details, budget and schedule with you. For school visits, we also confirm the school’s visiting rules.",
  },
  {
    title: "We take care of it.",
    text: "Our team visits, delivers, shops, supervises or sits with your loved one, with kindness and respect for your family’s privacy.",
  },
  {
    title: "You hear back.",
    text: "You receive a clear, friendly update on how it went, with photos or notes where appropriate, so you feel present even from afar.",
  },
];

export const VALUES = [
  { title: "Warmth", text: "We treat every family the way we would want ours treated." },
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
    text: "Before, during and after every visit, you get a clear update, so you are never left wondering.",
  },
  {
    title: "Personal attention",
    text: "We stay small on purpose, so every request matters.",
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
