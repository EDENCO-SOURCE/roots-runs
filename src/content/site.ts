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
  note?: string;
  faqs?: { question: string; answer: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "hospital-and-home-visits",
    tagline: "We sit beside them for you, with love.",
    title: "Hospital & Home Visits",
    summary: "When you cannot be there, we visit your loved one in hospital or at home, bring essentials and keep you updated.",
    image: photos.hospital.src,
    imageAlt: photos.hospital.alt,
    heading: "A Caring Presence When You Cannot Be There.",
    intro: ["Having a loved one in hospital or recovering at home while you are thousands of miles away can be difficult. You want to be there, offer encouragement, bring the little things they need and make sure they do not feel forgotten. Roots & Runs provides hospital and home visitation services for Kenyans living abroad who want someone to show up for their loved ones. We can visit patients, deliver requested essentials, spend time with them and share updates on how the visit went. Whether your loved one is undergoing treatment, recovering from surgery or simply needs some company, we help you maintain that personal connection."],
    lists: [{ title: "What's included", items: ["Hospital visits, subject to facility policies.", "Home visits for loved ones recovering from illness or surgery.", "Delivery of approved personal essentials.", "Delivery of meals and refreshments where permitted.", "Companionship and encouragement.", "Assistance with agreed non-medical errands.", "Updates and visit summaries for family members abroad."] }],
    faqs: [
      { question: "Can you visit someone in any hospital in Kenya?", answer: "We can arrange visits across Kenya, subject to hospital visitation policies, access requirements and scheduling." },
      { question: "Can you take food, clothes or personal items to the patient?", answer: "Yes. We can deliver requested items, provided they comply with the hospital's requirements." },
      { question: "Can you stay with the patient for several hours?", answer: "Extended visits may be arranged depending on availability, the hospital's rules and the agreed service package." },
      { question: "Will you communicate with the doctors on my behalf?", answer: "We can assist with agreed administrative communication where authorised, but we do not provide medical advice or make clinical decisions." },
      { question: "Can I arrange an urgent hospital visit?", answer: "Yes. Contact us through WhatsApp or our request form. We will assess availability, location and urgency before confirming." },
    ],
  },
  {
    slug: "family-check-ins",
    tagline: "We visit, so you are always close.",
    title: "Family Check-Ins",
    summary: "A one-off or regular visit to your parents, grandparents and relatives. We bring the groceries, stay for a proper chat, and tell you honestly how they are doing.",
    image: photos.family.src,
    imageAlt: photos.family.alt,
    heading: "Someone to Check on the People You Love.",
    intro: ["Being miles away from home shouldn't mean being out of touch with the people who matter most. At Roots & Runs, we provide thoughtful family check-in visits for parents, grandparents, relatives and loved ones across Kenya. Whether you need someone to visit your elderly mother, spend time with your father, or simply check how a family member is doing, we are here to help. Our team makes personal visits, offers companionship, delivers requested essentials and takes time to listen. We provide you with an honest update after each visit, helping you stay connected and reassured even when you cannot be physically present."],
    lists: [{ title: "What's included", items: ["Scheduled visits to parents, grandparents and relatives.", "Friendly conversations and companionship.", "Checking on general wellbeing and living conditions.", "Grocery and essential-item deliveries.", "Assistance with simple errands where agreed.", "Updates through WhatsApp, photos and written reports."] }],
    faqs: [
      { question: "Who can you visit on my behalf?", answer: "We can visit parents, grandparents, siblings, relatives or other loved ones living in Kenya, subject to consent and agreed arrangements." },
      { question: "Can I arrange regular visits?", answer: "Yes, weekly, fortnightly, monthly or occasional visits depending on family needs." },
      { question: "Will I receive feedback after the visit?", answer: "Yes, via agreed channels including WhatsApp messages, written summaries and photos where appropriate and with consent." },
      { question: "Can you purchase groceries or household essentials during the visit?", answer: "Yes, agreed items can be shopped for and delivered. Budget and delivery arrangements confirmed beforehand." },
      { question: "Do you provide nursing or medical care?", answer: "No. Family check-ins are non-medical; companionship and general wellbeing observations, not nursing, diagnosis or treatment." },
    ],
    note: "Our family check-ins are non-medical and do not replace professional healthcare, nursing or emergency services. Visits and photographs are arranged with appropriate consent.",
  },
  {
    slug: "boarding-school-visits",
    tagline: "We show up for your child, in your place.",
    title: "Boarding School Visits",
    summary: "A familiar, friendly face on visiting day. We visit your child on your behalf, bring favourite treats and essentials, and send you a loving update, so your child feels remembered and you feel close. Arranged with your consent and in line with school rules.",
    image: photos.school.src,
    imageAlt: photos.school.alt,
    heading: "A Familiar Face on Visiting Day.",
    intro: ["Being a parent living or working abroad can sometimes mean missing important moments in your child's school life. You may not always be available for visiting days, school events or those moments when your child simply needs to feel remembered. Roots & Runs helps parents living abroad stay connected with their children through organised boarding school visits. We visit your child on your behalf, bring approved essentials, spend time together and share a thoughtful update with you afterwards. Our visits are arranged with parental authorisation and in accordance with the school's visitor policies, safeguarding requirements and child protection procedures."],
    lists: [{ title: "What's included", items: ["Arranging visits on approved school visiting days.", "Delivering approved snacks, toiletries and personal essentials.", "Spending quality time with your child.", "Delivering letters, cards and personalised messages.", "Providing updates to parents after the visit.", "Sharing photographs where permitted by the school and authorised by the parent.", "Coordinating special visits for birthdays and other occasions, subject to school approval."] }],
    faqs: [
      { question: "Can you visit any boarding school in Kenya?", answer: "We can coordinate visits with schools across Kenya, subject to their policies, accessibility and approval." },
      { question: "What information do you need from me?", answer: "We need the school's name and location, your child's details, relevant school contact information, your authorisation and any special instructions required for the visit." },
      { question: "Can you take gifts and personal items to my child?", answer: "Yes. We can deliver approved gifts, snacks, toiletries, clothing and other permitted items." },
      { question: "Will I receive pictures of my child?", answer: "Where school rules and parental consent allow, we can share photographs or other agreed updates." },
      { question: "Can you visit outside official visiting days?", answer: "This depends entirely on the school's policies. We will confirm approval before arranging any visit." },
      { question: "Can you visit more than once during a school term?", answer: "Yes. You can arrange individual visits or a recurring visitation schedule." },
    ],
  },
  {
    slug: "gifts-and-celebrations",
    tagline: "We bring your love to their door. We celebrate on your behalf, and make it count.",
    title: "Gifts & Celebrations",
    summary: "Flowers, a cake, a hamper or a note in your own words, chosen around your budget and delivered on the day that matters. For birthdays, anniversaries, graduations, weddings, baby showers, thanksgiving, or simply because you miss them.",
    image: photos.gifts.src,
    imageAlt: photos.gifts.alt,
    heading: "Make Every Special Moment Feel Close, Even From Miles Away.",
    intro: ["Distance should never stop you from making someone feel special. Whether it is your mother's birthday, your parents' anniversary, a graduation, a wedding or simply a moment when you want someone back home to know you are thinking of them, Roots & Runs helps you celebrate from wherever you are in the world. We organise personalised gifts and deliveries, helping you turn your thoughtful intentions into meaningful experiences. From flowers and birthday cakes to carefully selected gift hampers, we help you make special occasions memorable. For fully hosted celebrations such as anniversaries, bridal showers and surprise parties, see Small Event Planning (Section 9)."],
    lists: [{ title: "What's included", items: ["Birthday cake and flower deliveries.", "Personalised gift hampers.", "Anniversary and Valentine's Day surprises.", "Graduation and achievement celebrations.", "Wedding and engagement gifts.", "Baby shower and newborn gifts.", "Customised gift packages.", "Handwritten cards and personalised messages.", "Scheduled deliveries for special occasions."] }],
    faqs: [
      { question: "Can I order a gift while living abroad?", answer: "Absolutely. You can place your request online or through WhatsApp, and we coordinate the arrangements in Kenya." },
      { question: "Can I customise a gift hamper?", answer: "Yes. Tell us what you would like included, your preferred budget and the recipient's preferences." },
      { question: "Can you deliver on a specific date?", answer: "Yes. We accept scheduled delivery requests, subject to location, availability and advance arrangements." },
      { question: "Can you keep the gift a surprise?", answer: "Yes. We can coordinate discreet deliveries and surprise arrangements where appropriate." },
      { question: "Do you deliver outside Nairobi?", answer: "We serve Nairobi and major towns, with other counties available by arrangement, subject to delivery availability, logistics and the nature of the requested items." },
      { question: "Can I include a personal message?", answer: "Yes. You can provide a message that we will include in a handwritten card or another agreed format." },
    ],
  },
  {
    slug: "errands-and-home-support",
    tagline: "We run it for you, so you can rest.",
    title: "Errands & Home Support",
    summary: "The everyday things that are hard to sort out from abroad: groceries, pharmacy collections where permitted, document deliveries, home checks, and supervising technicians, from a solar installation to new curtains or a full home makeover.",
    image: photos.errands.src,
    imageAlt: photos.errands.alt,
    heading: "Everyday Things, Taken Care of Back Home.",
    intro: ["Managing responsibilities back home while living abroad can be challenging. From shopping for household essentials to delivering important documents or arranging home improvements, some things simply require someone on the ground. Roots & Runs provides practical errand-running and household support services to help you manage everyday responsibilities in Kenya. Whether you need someone to purchase groceries, collect approved items, deliver documents, coordinate a repair or supervise a technician working at your home, we help make the process easier. You tell us what needs to be done, and we coordinate the arrangements on your behalf."],
    lists: [{ title: "What's included", items: ["Grocery shopping and household shopping.", "Collection and delivery of approved items.", "Document collection and delivery.", "Pharmacy collections where legally permitted, with a valid prescription and written authorisation.", "Arranging household maintenance appointments.", "Supervising technicians and service providers.", "Coordinating cleaning and home organisation.", "Shopping for furniture, appliances and household essentials.", "Coordinating home improvement projects.", "Preparing homes before the owner's arrival."] }],
    faqs: [
      { question: "Can you run errands anywhere in Kenya?", answer: "We serve Nairobi and major towns, with other counties available by arrangement, subject to the location, availability and feasibility of the requested assignment." },
      { question: "Can you purchase items using my money?", answer: "Yes. We agree on a shopping budget beforehand. You receive the relevant purchase details and receipts where available." },
      { question: "Can you supervise a fundi working at my house?", answer: "Yes. We can arrange visits to monitor agreed household repair or installation work and share progress updates." },
      { question: "Can you organise a complete home makeover?", answer: "We can help coordinate the process, source agreed items and supervise service providers. Larger projects require a separate scope and quotation." },
      { question: "Can you collect documents on my behalf?", answer: "Yes, where the issuing organisation permits an authorised representative to collect them. Appropriate authorisation and identification may be required." },
      { question: "Do you provide emergency errands?", answer: "Urgent requests can be assessed individually depending on the location, timing and availability of our team." },
    ],
  },
  {
    slug: "property-checks",
    tagline: "We keep watch over your property, on your behalf.",
    title: "Property Checks",
    summary: "You worked hard for it. We look in on your home, rental, land or project, regularly or just once, and send photos and video so you can see for yourself how things stand.",
    image: photos.property.src,
    imageAlt: photos.property.alt,
    heading: "Your Property Deserves Attention, Even When You Are Away.",
    intro: ["Owning property in Kenya while living abroad comes with responsibilities. You may have a family home, rental property, plot of land or an ongoing construction project that needs regular attention. Without someone physically checking on it, you may struggle to know what is happening on the ground. Roots & Runs provides property check-in and visual inspection support for Kenyans living abroad. We visit your property, observe its general condition, document visible issues and share photographs, videos and written reports to help you stay informed. Whether you need a one-time visit or regular property monitoring, we help you maintain visibility over what matters to you."],
    lists: [{ title: "What's included", items: ["Residential home visits and visual inspections.", "Checking doors, windows and visible access points.", "Checking the general condition of the compound.", "Identifying visible signs of damage or deterioration.", "Rental property check-ins.", "Visual land and plot visits.", "Construction progress observation.", "Supervising agreed maintenance activities.", "Photograph and video documentation.", "Scheduled property monitoring reports."] }],
    faqs: [
      { question: "Can you inspect my property anywhere in Kenya?", answer: "Yes. We coordinate property visits in Nairobi and major towns, and in other counties by arrangement, depending on accessibility and the nature of the assignment." },
      { question: "Will I receive pictures and videos?", answer: "Yes. We provide agreed photographic and video updates to help you understand the property's visible condition." },
      { question: "Can you check on my rental property?", answer: "Yes. We can arrange visits to observe the general condition of the property and document visible maintenance concerns." },
      { question: "Can you monitor my construction project?", answer: "Yes. We can arrange scheduled site visits, document visible progress and share observations. This is not a substitute for professional architectural, engineering or quantity-surveying inspections." },
      { question: "Can you visit my property every month?", answer: "Yes. We can arrange recurring visits depending on your preferred schedule and location." },
      { question: "Can you collect rent from my tenants?", answer: "This would need to be assessed separately, including the necessary authorisation, accountability and agreed payment-handling arrangements. Our standard property checks do not automatically include rent collection. Where rent or other payments are handled by agreement, we work only with written authorisation and provide receipts and records." },
      { question: "Can you arrange repairs if you discover a problem?", answer: "Yes. With your approval, we can help coordinate suitable technicians or service providers and provide progress updates." },
    ],
  },
  {
    slug: "bereavement-and-after-burial-visits",
    tagline: "We stand with your family, in your place.",
    title: "Bereavement & After-Burial Visits",
    summary: "When you could not travel for the funeral, we visit the family and the graveside for you, and afterwards tell you about it as someone who was there.",
    image: photos.bereavement.src,
    imageAlt: photos.bereavement.alt,
    heading: "When You Cannot Travel Home to Say Goodbye.",
    intro: ["Losing someone you love is difficult enough. Not being able to travel home for their funeral can make the experience even more painful. Sometimes work commitments, travel restrictions, financial circumstances or other responsibilities make it impossible to be physically present when your family needs you most. Roots & Runs offers compassionate bereavement and after-burial visitation services for Kenyans living abroad. We can visit grieving family members, pay our respects at the graveside, deliver flowers or a personal message and help you maintain a connection with your family during a difficult time. We approach every assignment with dignity, sensitivity and respect for the family, their traditions and cultural practices."],
    lists: [{ title: "What's included", items: ["Visiting grieving family members.", "Delivering flowers and condolence messages.", "Attending agreed memorial or remembrance gatherings.", "Paying respects at the graveside.", "Arranging graveside flower placements.", "Sharing agreed updates and photographs.", "Coordinating anniversary remembrance visits.", "Delivering personalised messages on behalf of family members abroad."] }],
    faqs: [
      { question: "Can you attend a funeral on my behalf?", answer: "Where arrangements and timing permit, we can arrange representation and attendance at a funeral or memorial gathering. We represent you and your family; we do not organise or manage the funeral itself." },
      { question: "Can you visit the grave of my loved one?", answer: "Yes. We can arrange graveside visits, pay respects and place flowers or other agreed tributes." },
      { question: "Can you deliver a condolence message to the family?", answer: "Yes. You can provide a personal message, which we can communicate respectfully to the family." },
      { question: "Can you share photographs or videos of the graveside visit?", answer: "Yes, where appropriate and with consideration for the family's privacy and wishes." },
      { question: "Can you arrange a visit on the anniversary of someone's passing?", answer: "Yes. We can coordinate scheduled remembrance visits and agreed tributes." },
      { question: "Do you handle funeral arrangements?", answer: "Our service is limited to visitation and representation on your behalf, and we do not organise or manage funerals. Any additional funeral coordination must be separately discussed and agreed." },
    ],
  },
  {
    slug: "personalised-requests",
    tagline: "Tell us what matters, and we will do it for you.",
    title: "Personalised Requests",
    summary: "Not every need fits a category, and that is perfectly fine. Tell us what would help and we will confirm whether we can arrange it safely, legally and professionally.",
    image: photos.personal.src,
    imageAlt: photos.personal.alt,
    heading: "If It Matters to You, Let's Find a Way to Help.",
    intro: ["Not every need fits neatly into a service category. Sometimes you need something specific done back home, and you simply need a reliable person to coordinate it. Roots & Runs welcomes personalised requests from Kenyans living abroad. Whether it involves coordinating a special family arrangement, organising a surprise, making a local follow-up or handling an unusual task, we are happy to explore how we can help. Tell us what you have in mind, where the service is needed and when you would like it done. We will review your request, establish what is required and provide a personalised plan and quotation."],
    lists: [{ title: "What's included", items: ["Arranging a surprise family gathering (for fully hosted small events, see Section 9).", "Coordinating special family occasions.", "Organising home preparation before your arrival.", "Delivering special messages and packages.", "Coordinating approved local appointments.", "Making specific family follow-ups.", "Assisting with unique household arrangements.", "Coordinating multiple errands in one assignment."] }],
    faqs: [
      { question: "What if my request is not listed on your website?", answer: "You can still contact us. We assess personalised requests individually." },
      { question: "Can I request several services at once?", answer: "Yes. We can combine different assignments into one coordinated service plan." },
      { question: "Do you accept requests from outside Kenya?", answer: "Yes. Our services are designed for Kenyans living, working or studying abroad who need assistance back home." },
      { question: "Are there services you cannot provide?", answer: "Yes. We do not undertake illegal, unsafe, unethical or unauthorised activities. We will explain if a request falls outside our scope." },
      { question: "How do I get a quotation for a personalised request?", answer: "Submit your request through our website or contact us on WhatsApp. We will discuss the details and prepare a quotation." },
      { question: "Who can use Roots & Runs Diaspora Concierge services?", answer: "Roots & Runs primarily serves Kenyans living, working or studying abroad who need reliable assistance with family visits, errands, property checks and other personal responsibilities in Kenya." },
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
    text: "Tell us who is on your mind, or what needs doing, and where and when. A single visit or a standing arrangement, both are welcome.",
  },
  {
    title: "We agree the plan.",
    text: "We listen first. Then we confirm that we can arrange it safely, legally and professionally, and agree the details, budget and schedule with you. For school visits, we also confirm the school’s visiting rules.",
  },
  {
    title: "We take care of it.",
    text: "Someone from our team visits, delivers, shops, supervises or simply sits with your loved one, with kindness and respect for your family’s privacy.",
  },
  {
    title: "You hear back.",
    text: "We tell you how it went, plainly and warmly, with photos or notes where appropriate. It is the next best thing to being in the room.",
  },
];

export const VALUES = [
  { title: "Warmth", text: "We look after your family the way we would want ours looked after." },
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
  return `https://wa.me/254701346466?text=${encodeURIComponent(`Hello Roots & Runs, I would like to enquire about ${service}. Please help me arrange a personalised quotation.`)}`;
}

export const TEAM_COPY = {
  name: "Roots & Runs",
  heading: "The team behind Roots & Runs",
  description: "A kind, dependable pair of hands for Kenyans living abroad. Get in touch at",
  questions: "Questions? Write to",
  storyTitle: "Care that brings home closer.",
  story: "Roots & Runs exists for the moments when distance makes it hard to be there. A visit, a thoughtful message or a helping hand can bring comfort to the people you love.",
  promise: "We do not replace family. We stand in for you, gently and faithfully.",
};
