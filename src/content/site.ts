import contactHeroAsset from "@/assets/personal-request-delivery.webp";
import termsHeroAsset from "@/assets/termsHero.webp";
import familyVideo from "@/assets/family-visit.mp4";
import flowersNotePhoto from "@/assets/flowers-note.webp";
import teaPhoto from "@/assets/hands-tea.webp";
import homeCareAsset from "@/assets/homeCare.webp";
import personalHomeAsset from "@/assets/personal.webp";
import heroHomeAsset from "@/assets/hero-home.webp";
import bereavementStillAsset from "@/assets/bereavement.webp";
import specialOccasionAsset from "@/assets/special-occasion.webp";
import blogHeroAsset from "@/assets/blogHero.webp";
import privacyHeroAsset from "@/assets/privacyHero.webp";
import hospitalAsset from "@/assets/hospital.webp";
import familyAsset from "@/assets/family.webp";
import schoolAsset from "@/assets/school.webp";
import giftsAsset from "@/assets/gifts.webp";
import errandsAsset from "@/assets/errands.webp";
import propertyAsset from "@/assets/property.webp";
import bereavementAsset from "@/assets/bereavement-family-support.webp";
import personalAsset from "@/assets/personal-request-delivery.webp";
import privacyPostAsset from "@/assets/privacyPost.webp";
import homelandAsset from "@/assets/homeland.webp";

export const photos = {
  contactHero: { src: contactHeroAsset, alt: "A visitor delivering groceries to a smiling older woman at home" },
  termsHero: { src: termsHeroAsset, alt: "A woman holding bags of food outdoors" },
  videoPoster: { src: homelandAsset, alt: "Rolling green tea fields and trees in Kericho, Kenya" },
  familyVisit: { src: familyAsset, alt: "A visitor sharing tea and laughter with an older man on his veranda" },
  flowersNote: { src: flowersNotePhoto, alt: "A bouquet of soft pink flowers" },
  tea: { src: teaPhoto, alt: "A teapot pouring tea into a cup" },

  homeCare: { src: homeCareAsset, alt: "A team member checking a grocery receipt beside a basket of vegetables" },
  homeSupport: { src: privacyPostAsset, alt: "Family hands held together in a black and white photograph" },
  aboutHero: { src: personalHomeAsset, alt: "A team member arranging flowers and fruit in a welcoming home" },
  aboutStory: { src: teaPhoto, alt: "A teapot pouring warm tea into a cup" },
  servicesHero: { src: familyAsset, alt: "A visitor sharing tea and laughter with an older man on his veranda" },
  blogHero: { src: blogHeroAsset, alt: "A smiling young man holding books in a library" },
  privacyHero: { src: privacyHeroAsset, alt: "A mother and son sharing a hug indoors" },
  hospital: { src: hospitalAsset, alt: "A visitor sitting at the bedside of an older woman in hospital" },
  family: { src: familyAsset, alt: "A visitor sharing tea and laughter with an older man on his veranda" },
  school: { src: schoolAsset, alt: "A visitor sitting with a student at school with supplies on the table" },
  gifts: { src: giftsAsset, alt: "A woman receiving a gift box with flowers at her front door" },
  errands: { src: errandsAsset, alt: "A team member unpacking a basket of fresh groceries in a kitchen" },
  property: { src: propertyAsset, alt: "A team member photographing a house from the gate" },
  bereavement: { src: bereavementAsset, alt: "A visitor comforting an older woman beside a grave with white flowers" },
  occasions: { src: specialOccasionAsset, alt: "A smiling woman celebrating at an intimate family event" },
  personal: { src: personalAsset, alt: "A visitor delivering a basket of groceries to an older woman at her door" },
  storyPost: { src: heroHomeAsset, alt: "A woman walking toward a family home in the Kenyan countryside" },
  privacyPost: { src: privacyPostAsset, alt: "Family hands held together in a black and white photograph" },
  homeland: { src: homelandAsset, alt: "Rolling green tea fields and trees in Kericho, Kenya" },
  lossPost: { src: bereavementStillAsset, alt: "A visitor placing white lilies at a graveside with dignity" },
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
  howItWorks?: { title: string; description: string }[];
  faqs?: { question: string; answer: string }[];
  note?: string;
};

export const SERVICES: Service[] = [
  {
    slug: "hospital-and-home-visits",
    title: "Hospital & Home Visits",
    tagline: "A Caring Presence When You Cannot Be There.",
    heading: "A Caring Presence When You Cannot Be There.",
    summary:
      "Having a loved one in hospital or recovering at home while you are thousands of miles away can be difficult.",
    image: photos.hospital.src,
    imageAlt: photos.hospital.alt,
    howItWorks: [
      {
        title: "Tell us what you need.",
        description:
          "Share the service you need, the location, your preferred date and any important details.",
      },
      {
        title: "Receive your personalised quotation.",
        description:
          "We review your request and provide a quotation outlining the proposed arrangements and costs.",
      },
      {
        title: "Approve the arrangements.",
        description:
          "Once you approve the quotation, we confirm the schedule, responsibilities and any necessary arrangements.",
      },
      {
        title: "We deliver the service.",
        description:
          "Our team coordinates the agreed assignment with care, professionalism and respect for your family’s privacy.",
      },
      {
        title: "Receive your update.",
        description:
          "We share feedback after the service, including photographs or a written summary where appropriate and with consent.",
      },
    ],
    intro: [
      "Having a loved one in hospital or recovering at home while you are thousands of miles away can be difficult. You want to be there, offer encouragement, bring the little things they need and make sure they do not feel forgotten. Roots & Runs provides hospital and home visitation services for Kenyans living abroad who want someone to show up for their loved ones. We can visit patients, deliver requested essentials, spend time with them and share updates on how the visit went. Whether your loved one is undergoing treatment, recovering from surgery or simply needs some company, we help you maintain that personal connection.",
    ],
    lists: [
      {
        title: "What's included",
        items: [
          "Hospital visits, subject to facility policies.",
          "Home visits for loved ones recovering from illness or surgery.",
          "Delivery of approved personal essentials.",
          "Delivery of meals and refreshments where permitted.",
          "Companionship and encouragement.",
          "Assistance with agreed non-medical errands.",
          "Updates and visit summaries for family members abroad.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you visit someone in any hospital in Kenya?",
        answer:
          "We can arrange visits across Kenya, subject to hospital visitation policies, access requirements and scheduling.",
      },
      {
        question: "Can you take food, clothes or personal items to the patient?",
        answer:
          "Yes. We can deliver requested items, provided they comply with the hospital's requirements.",
      },
      {
        question: "Can you stay with the patient for several hours?",
        answer:
          "Extended visits may be arranged depending on availability, the hospital's rules and the agreed service package.",
      },
      {
        question: "Will you communicate with the doctors on my behalf?",
        answer:
          "We can assist with agreed administrative communication where authorised, but we do not provide medical advice or make clinical decisions.",
      },
      {
        question: "Can I arrange an urgent hospital visit?",
        answer:
          "Yes. Contact us through WhatsApp or our request form. We will assess availability, location and urgency before confirming.",
      },
    ],
    note:
      "Our support is non-medical and does not replace professional healthcare or emergency services.",
  },
  {
    slug: "family-check-ins",
    tagline: "We visit, so you are always close.",
    title: "Family Check-Ins",
    summary:
      "Being miles away from home shouldn't mean being out of touch with the people who matter most.",
    image: photos.family.src,
    imageAlt: photos.family.alt,
    howItWorks: [
      {
        title: "Tell us what you need.",
        description:
          "Share the service you need, the location, your preferred date and any important details.",
      },
      {
        title: "Receive your personalised quotation.",
        description:
          "We review your request and provide a quotation outlining the proposed arrangements and costs.",
      },
      {
        title: "Approve the arrangements.",
        description:
          "Once you approve the quotation, we confirm the schedule, responsibilities and any necessary arrangements.",
      },
      {
        title: "We deliver the service.",
        description:
          "Our team coordinates the agreed assignment with care, professionalism and respect for your family’s privacy.",
      },
      {
        title: "Receive your update.",
        description:
          "We share feedback after the service, including photographs or a written summary where appropriate and with consent.",
      },
    ],
    heading: "Someone to Check on the People You Love.",
    intro: [
      "Being miles away from home shouldn't mean being out of touch with the people who matter most. At Roots & Runs, we provide thoughtful family check-in visits for parents, grandparents, relatives and loved ones across Kenya. Whether you need someone to visit your elderly mother, spend time with your father, or simply check how a family member is doing, we are here to help. Our team makes personal visits, offers companionship, delivers requested essentials and takes time to listen. We provide you with an honest update after each visit, helping you stay connected and reassured even when you cannot be physically present.",
    ],
    lists: [
      {
        title: "What's included",
        items: [
          "Scheduled visits to parents, grandparents and relatives.",
          "Friendly conversations and companionship.",
          "Checking on general wellbeing and living conditions.",
          "Grocery and essential-item deliveries.",
          "Assistance with simple errands where agreed.",
          "Updates through WhatsApp, photos and written reports.",
          "One-time or recurring visits.",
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
    howItWorks: [
      {
        title: "Tell us what you need.",
        description:
          "Share the service you need, the location, your preferred date and any important details.",
      },
      {
        title: "Receive your personalised quotation.",
        description:
          "We review your request and provide a quotation outlining the proposed arrangements and costs.",
      },
      {
        title: "Approve the arrangements.",
        description:
          "Once you approve the quotation, we confirm the schedule, responsibilities and any necessary arrangements.",
      },
      {
        title: "We deliver the service.",
        description:
          "Our team coordinates the agreed assignment with care, professionalism and respect for your family’s privacy.",
      },
      {
        title: "Receive your update.",
        description:
          "We share feedback after the service, including photographs or a written summary where appropriate and with consent.",
      },
    ],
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
    tagline: "Make Every Special Moment Feel Close, Even From Miles Away.",
    title: "Gifts & Celebrations",
    summary:
      "Distance should never stop you from making someone feel special.",
    image: photos.gifts.src,
    imageAlt: photos.gifts.alt,
    howItWorks: [
      {
        title: "Tell us what you need.",
        description:
          "Share the service you need, the location, your preferred date and any important details.",
      },
      {
        title: "Receive your personalised quotation.",
        description:
          "We review your request and provide a quotation outlining the proposed arrangements and costs.",
      },
      {
        title: "Approve the arrangements.",
        description:
          "Once you approve the quotation, we confirm the schedule, responsibilities and any necessary arrangements.",
      },
      {
        title: "We deliver the service.",
        description:
          "Our team coordinates the agreed assignment with care, professionalism and respect for your family’s privacy.",
      },
      {
        title: "Receive your update.",
        description:
          "We share feedback after the service, including photographs or a written summary where appropriate and with consent.",
      },
    ],
    heading: "Make Every Special Moment Feel Close, Even From Miles Away.",
    intro: [
      "Distance should never stop you from making someone feel special. Whether it is your mother's birthday, your parents' anniversary, a graduation, a wedding or simply a moment when you want someone back home to know you are thinking of them, Roots & Runs helps you celebrate from wherever you are in the world. We organise personalised gifts and deliveries, helping you turn your thoughtful intentions into meaningful experiences. From flowers and birthday cakes to carefully selected gift hampers, we help you make special occasions memorable. For fully hosted celebrations such as anniversaries, bridal showers and surprise parties, see Small Event Planning (Section 9).",
    ],
    lists: [
      {
        title: "What's included",
        items: [
          "Birthday cake and flower deliveries.",
          "Personalised gift hampers.",
          "Anniversary and Valentine's Day surprises.",
          "Graduation and achievement celebrations.",
          "Wedding and engagement gifts.",
          "Baby shower and newborn gifts.",
          "Customised gift packages.",
          "Handwritten cards and personalised messages.",
          "Scheduled deliveries for special occasions.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I order a gift while living abroad?",
        answer:
          "Absolutely. You can place your request online or through WhatsApp, and we coordinate the arrangements in Kenya.",
      },
      {
        question: "Can I customise a gift hamper?",
        answer:
          "Yes. Tell us what you would like included, your preferred budget and the recipient's preferences.",
      },
      {
        question: "Can you deliver on a specific date?",
        answer:
          "Yes. We accept scheduled delivery requests, subject to location, availability and advance arrangements.",
      },
      {
        question: "Can you keep the gift a surprise?",
        answer:
          "Yes. We can coordinate discreet deliveries and surprise arrangements where appropriate.",
      },
      {
        question: "Do you deliver outside Nairobi?",
        answer:
          "We serve Nairobi and major towns, with other counties available by arrangement, subject to delivery availability, logistics and the nature of the requested items.",
      },
      {
        question: "Can I include a personal message?",
        answer:
          "Yes. You can provide a message that we will include in a handwritten card or another agreed format.",
      },
    ],
  },
  {
    slug: "errands-and-home-support",
    tagline: "Everyday Things, Taken Care of Back Home.",
    title: "Errands & Home Support",
    summary:
      "Managing responsibilities back home while living abroad can be challenging.",
    image: photos.errands.src,
    imageAlt: photos.errands.alt,
    howItWorks: [
      {
        title: "Tell us what you need.",
        description:
          "Share the service you need, the location, your preferred date and any important details.",
      },
      {
        title: "Receive your personalised quotation.",
        description:
          "We review your request and provide a quotation outlining the proposed arrangements and costs.",
      },
      {
        title: "Approve the arrangements.",
        description:
          "Once you approve the quotation, we confirm the schedule, responsibilities and any necessary arrangements.",
      },
      {
        title: "We deliver the service.",
        description:
          "Our team coordinates the agreed assignment with care, professionalism and respect for your family’s privacy.",
      },
      {
        title: "Receive your update.",
        description:
          "We share feedback after the service, including photographs or a written summary where appropriate and with consent.",
      },
    ],
    heading: "Everyday Things, Taken Care of Back Home.",
    intro: [
      "Managing responsibilities back home while living abroad can be challenging. From shopping for household essentials to delivering important documents or arranging home improvements, some things simply require someone on the ground. Roots & Runs provides practical errand-running and household support services to help you manage everyday responsibilities in Kenya. Whether you need someone to purchase groceries, collect approved items, deliver documents, coordinate a repair or supervise a technician working at your home, we help make the process easier. You tell us what needs to be done, and we coordinate the arrangements on your behalf.",
    ],
    lists: [
      {
        title: "What's included",
        items: [
          "Grocery shopping and household shopping.",
          "Collection and delivery of approved items.",
          "Document collection and delivery.",
          "Pharmacy collections where legally permitted, with a valid prescription and written authorisation.",
          "Arranging household maintenance appointments.",
          "Supervising technicians and service providers.",
          "Coordinating cleaning and home organisation.",
          "Shopping for furniture, appliances and household essentials.",
          "Coordinating home improvement projects.",
          "Preparing homes before the owner's arrival.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you run errands anywhere in Kenya?",
        answer:
          "We serve Nairobi and major towns, with other counties available by arrangement, subject to the location, availability and feasibility of the requested assignment.",
      },
      {
        question: "Can you purchase items using my money?",
        answer:
          "Yes. We agree on a shopping budget beforehand. You receive the relevant purchase details and receipts where available.",
      },
      {
        question: "Can you supervise a fundi working at my house?",
        answer:
          "Yes. We can arrange visits to monitor agreed household repair or installation work and share progress updates.",
      },
      {
        question: "Can you organise a complete home makeover?",
        answer:
          "We can help coordinate the process, source agreed items and supervise service providers. Larger projects require a separate scope and quotation.",
      },
      {
        question: "Can you collect documents on my behalf?",
        answer:
          "Yes, where the issuing organisation permits an authorised representative to collect them. Appropriate authorisation and identification may be required.",
      },
      {
        question: "Do you provide emergency errands?",
        answer:
          "Urgent requests can be assessed individually depending on the location, timing and availability of our team.",
      },
    ],
  },
  {
    slug: "property-checks",
    tagline: "We keep watch over your property, on your behalf.",
    title: "Property Checks",
    summary:
      "You worked hard for it. We look in on your home, rental, land or project, regularly or just once, and send photos and video so you can see for yourself how things stand.",
    image: photos.property.src,
    imageAlt: photos.property.alt,
    howItWorks: [
      {
        title: "Tell us what you need.",
        description:
          "Share the service you need, the location, your preferred date and any important details.",
      },
      {
        title: "Receive your personalised quotation.",
        description:
          "We review your request and provide a quotation outlining the proposed arrangements and costs.",
      },
      {
        title: "Approve the arrangements.",
        description:
          "Once you approve the quotation, we confirm the schedule, responsibilities and any necessary arrangements.",
      },
      {
        title: "We deliver the service.",
        description:
          "Our team coordinates the agreed assignment with care, professionalism and respect for your family’s privacy.",
      },
      {
        title: "Receive your update.",
        description:
          "We share feedback after the service, including photographs or a written summary where appropriate and with consent.",
      },
    ],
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
    howItWorks: [
      {
        title: "Tell us what you need.",
        description:
          "Share the service you need, the location, your preferred date and any important details.",
      },
      {
        title: "Receive your personalised quotation.",
        description:
          "We review your request and provide a quotation outlining the proposed arrangements and costs.",
      },
      {
        title: "Approve the arrangements.",
        description:
          "Once you approve the quotation, we confirm the schedule, responsibilities and any necessary arrangements.",
      },
      {
        title: "We deliver the service.",
        description:
          "Our team coordinates the agreed assignment with care, professionalism and respect for your family’s privacy.",
      },
      {
        title: "Receive your update.",
        description:
          "We share feedback after the service, including photographs or a written summary where appropriate and with consent.",
      },
    ],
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
    howItWorks: [
      {
        title: "Tell us what you need.",
        description:
          "Share the service you need, the location, your preferred date and any important details.",
      },
      {
        title: "Receive your personalised quotation.",
        description:
          "We review your request and provide a quotation outlining the proposed arrangements and costs.",
      },
      {
        title: "Approve the arrangements.",
        description:
          "Once you approve the quotation, we confirm the schedule, responsibilities and any necessary arrangements.",
      },
      {
        title: "We deliver the service.",
        description:
          "Our team coordinates the agreed assignment with care, professionalism and respect for your family’s privacy.",
      },
      {
        title: "Receive your update.",
        description:
          "We share feedback after the service, including photographs or a written summary where appropriate and with consent.",
      },
    ],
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
    tagline: "If It Matters to You, Let's Find a Way to Help.",
    title: "Personalised Requests",
    summary:
      "Not every need fits neatly into a service category.",
    image: photos.personal.src,
    imageAlt: photos.personal.alt,
    howItWorks: [
      {
        title: "Tell us what you need.",
        description:
          "Share the service you need, the location, your preferred date and any important details.",
      },
      {
        title: "Receive your personalised quotation.",
        description:
          "We review your request and provide a quotation outlining the proposed arrangements and costs.",
      },
      {
        title: "Approve the arrangements.",
        description:
          "Once you approve the quotation, we confirm the schedule, responsibilities and any necessary arrangements.",
      },
      {
        title: "We deliver the service.",
        description:
          "Our team coordinates the agreed assignment with care, professionalism and respect for your family’s privacy.",
      },
      {
        title: "Receive your update.",
        description:
          "We share feedback after the service, including photographs or a written summary where appropriate and with consent.",
      },
    ],
    heading: "If It Matters to You, Let's Find a Way to Help.",
    intro: [
      "Not every need fits neatly into a service category. Sometimes you need something specific done back home, and you simply need a reliable person to coordinate it. Roots & Runs welcomes personalised requests from Kenyans living abroad. Whether it involves coordinating a special family arrangement, organising a surprise, making a local follow-up or handling an unusual task, we are happy to explore how we can help. Tell us what you have in mind, where the service is needed and when you would like it done. We will review your request, establish what is required and provide a personalised plan and quotation.",
    ],
    lists: [
      {
        title: "What's included",
        items: [
          "Arranging a surprise family gathering (for fully hosted small events, see Section 9).",
          "Coordinating special family occasions.",
          "Organising home preparation before your arrival.",
          "Delivering special messages and packages.",
          "Coordinating approved local appointments.",
          "Making specific family follow-ups.",
          "Assisting with unique household arrangements.",
          "Coordinating multiple errands in one assignment.",
        ],
      },
    ],
    faqs: [
      {
        question: "What if my request is not listed on your website?",
        answer:
          "You can still contact us. We assess personalised requests individually.",
      },
      {
        question: "Can I request several services at once?",
        answer:
          "Yes. We can combine different assignments into one coordinated service plan.",
      },
      {
        question: "Do you accept requests from outside Kenya?",
        answer:
          "Yes. Our services are designed for Kenyans living, working or studying abroad who need assistance back home.",
      },
      {
        question: "Are there services you cannot provide?",
        answer:
          "Yes. We do not undertake illegal, unsafe, unethical or unauthorised activities. We will explain if a request falls outside our scope.",
      },
      {
        question: "How do I get a quotation for a personalised request?",
        answer:
          "Submit your request through our website or contact us on WhatsApp. We will discuss the details and prepare a quotation.",
      },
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
