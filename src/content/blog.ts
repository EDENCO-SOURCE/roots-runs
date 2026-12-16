import { photos } from "./site";

export type Block =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "story"; paras: string[] }
  | { t: "sign"; lines: string[] }
  | { t: "panel"; title: string; items: string[]; after: string };

export type Post = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  minutes: number;
  date: string;
  image: string;
  imageAlt: string;
  blocks: Block[];
  cta: { text: string; label: string };
};

export const CATEGORIES = [
  "Caring for Family",
  "Home & Property",
  "In Loss & Remembrance",
  "Celebrations",
  "Life Abroad",
  "Behind the Scenes",
];

export const PRIVACY_POST = "how-we-protect-your-familys-privacy";

export const POSTS: Post[] = [
  {
    slug: "why-we-started-roots-and-runs",
    category: "Behind the Scenes",
    title: "Why we started Roots & Runs",
    excerpt:
      "A midnight phone call, a refused leave request, and the afternoon that changed everything.",
    minutes: 4,
    date: "22 November 2026",
    image: photos.tea.src,
    imageAlt: photos.tea.alt,
    blocks: [
      {
        t: "p",
        text: "If you live abroad, you probably know the feeling. Your phone buzzes at midnight with news from home. A parent is unwell. A funeral is happening, and you cannot be there. You would give almost anything to be in the room.",
      },
      {
        t: "p",
        text: "Roots & Runs began with that feeling. My name is Ethel Andere, and this is how it started for me.",
      },
      {
        t: "story",
        paras: [
          "A few years ago I was working abroad when a call came to say my mother had been taken to hospital. My leave request was refused, and the earliest flight I could afford was nine days away. I sent money that night, and it helped. But it did not stop me picturing her alone in a hospital bed.",
          "The next afternoon, a friend from church sat with her, brought her soup, and sent me a photo. My mother, sitting up, holding a cup of tea. I cried at my desk. It was not the soup, or even the photo. It was knowing that someone had been there on my behalf.",
          "That day taught me what money alone cannot do. I started Roots & Runs so that no one has to wait nine days to feel close.",
        ],
      },
      {
        t: "p",
        text: "People wanted a familiar, kind face to visit, to carry a note, to check the house, to sit with a grieving family on their behalf, and then tell them how it went. That is what we do. We do not replace family. We stand in for you, gently and faithfully.",
      },
      {
        t: "p",
        text: "We are small on purpose, so every request gets real attention. Whether it is a hospital visit, a home check or a heartfelt gift, we treat your family the way we would want ours treated.",
      },
      { t: "sign", lines: ["With warmth,", "Ethel"] },
    ],
    cta: {
      text: "If there is someone you wish you could look in on today, tell us. We would be honoured to help.",
      label: "Start a request",
    },
  },
  {
    slug: "how-we-protect-your-familys-privacy",
    category: "Behind the Scenes",
    title: "How we protect your family’s privacy",
    excerpt: "What we promise, in plain words, before you trust us with the people you love.",
    minutes: 3,
    date: "22 November 2026",
    image: photos.privacyPost.src,
    imageAlt: photos.privacyPost.alt,
    blocks: [
      {
        t: "p",
        text: "When you ask someone to visit the people you love, trust is everything. Here is what we promise, in plain words.",
      },
      { t: "h", text: "We ask before we act." },
      {
        t: "p",
        text: "Visits to hospital patients and bereaved families happen only with the right permission: yours, and the facility’s or family’s where needed.",
      },
      { t: "h", text: "We follow the rules of the place we visit." },
      {
        t: "p",
        text: "Hospitals, homes and families each have their own customs and policies. We respect them.",
      },
      { t: "h", text: "We keep details private." },
      {
        t: "p",
        text: "What you tell us about your family stays with the people who need it to help you. We do not share your information, photos or stories without permission.",
      },
      { t: "h", text: "We are gentle and respectful." },
      {
        t: "p",
        text: "We arrive on time, speak with care, and follow each family’s customs and wishes. If anything concerns us, we tell you promptly.",
      },
      { t: "h", text: "We are honest about our limits." },
      {
        t: "p",
        text: "Our support is non-medical. We do not give legal, valuation or land-registry advice, and we do not replace a parent, guardian, doctor or counsellor. When you need a professional, we will say so and help you find one.",
      },
      { t: "h", text: "We tell you what happened." },
      {
        t: "p",
        text: "After every visit, you get a clear update, so you are never left wondering.",
      },
      { t: "h", text: "How we check our staff." },
      {
        t: "p",
        text: "Before anyone visits your family, every member of our team goes through these steps:",
      },
      {
        t: "ul",
        items: [
          "We check their national ID.",
          "We take up references from people who know them well.",
          "We meet each person face to face.",
          "We brief and train them before their first visit.",
          "We ask them to sign a confidentiality agreement.",
          "We ask for police clearance (a Kenyan certificate of good conduct).",
          "We tell you the visitor’s name before they arrive.",
        ],
      },
      { t: "p", text: "You should never have to wonder who is at your family’s door." },
    ],
    cta: {
      text: "Questions about how we protect your family? We are always happy to answer.",
      label: "Write to us",
    },
  },
  {
    slug: "missed-a-funeral-gentle-ways-to-show-up",
    category: "In Loss & Remembrance",
    title: "Missed a funeral? Gentle ways to show up from far away",
    excerpt: "Kind, meaningful ways to be present when you cannot travel home.",
    minutes: 4,
    date: "22 November 2026",
    image: photos.lossPost.src,
    imageAlt: photos.lossPost.alt,
    blocks: [
      {
        t: "p",
        text: "Distance, work, visas and flights do not always allow us to travel home when someone we love is laid to rest. If you could not be there, you may be carrying a heavy mix of grief and guilt. Please be gentle with yourself. Missing a funeral does not mean you did not love them, and there are still kind, meaningful ways to show up.",
      },
      { t: "h", text: "Talk to the family first." },
      {
        t: "p",
        text: "If you can, call someone close to the family and ask what would help. Every family has its own customs, and the best gestures follow their wishes.",
      },
      { t: "h", text: "Send your words." },
      {
        t: "p",
        text: "A handwritten note or a short message, shared in person, can mean more than a perfect speech. Mention a memory, a quality you loved, or simply how much they meant to you.",
      },
      { t: "h", text: "Contribute in a way that helps." },
      {
        t: "p",
        text: "Support towards the funeral costs or the household’s needs is a real comfort. Where you can, have it handed over personally, with a kind word.",
      },
      { t: "h", text: "Visit after the burial." },
      {
        t: "p",
        text: "In the first days, a grieving home is often full of people. Then it goes quiet. A visit in the weeks that follow can be a gift.",
      },
      { t: "h", text: "Remember the graveside." },
      {
        t: "p",
        text: "Flowers or a wreath, with your name and message, quietly say: we have not forgotten.",
      },
      { t: "h", text: "Mark the anniversaries." },
      {
        t: "p",
        text: "Memorials and anniversaries can be hard days. A visit or flowers shows that your care continues.",
      },
      {
        t: "panel",
        title:
          "How Roots & Runs can stand in for you. With the family’s consent, and in line with their customs, we can:",
        items: [
          "Visit the bereaved family and sit with them on your behalf",
          "Deliver your condolence card, note or personal message",
          "Bring food, groceries or essentials to the grieving household",
          "Hand over your contribution or support in person",
          "Visit the grave and lay flowers or a wreath for you",
          "Share photos or a short video update, if the family is comfortable",
          "Mark memorials and anniversaries with a visit or flowers",
        ],
        after:
          "We never intrude. If a family prefers privacy, we respect that completely, and we tell you how it went.",
      },
    ],
    cta: {
      text: "If you could not be there, let us be there for you.",
      label: "Request a bereavement visit",
    },
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
