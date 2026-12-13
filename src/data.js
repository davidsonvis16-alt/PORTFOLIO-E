/* All site content in one place. */

/* The studio email. Empty until the real address is confirmed; every place
   that shows an email hides itself while this is empty. */
export const EMAIL = "hello@tessy.co.ke";

/* Real client work — live sites in use by the people they were built for. Numbers stay hedged
   until they are actually measured; no invented precision. */
export const CASE_STUDIES = [
  {
    n: "01",
    client: "BakeMart Coffee House",
    icon: "cup",
    place: "Nakuru",
    need: "The only open-kitchen coffee shop in Nakuru needed a menu customers could read before walking in, and orders they could take without a phone call.",
    constraint:
      "Menu and ordering run off one Supabase backend — the storefront had to stay quick while orders were landing in the same database mid-service.",
    spec: [
      ["STACK", "React · Supabase · Tailwind"],
      ["SCOPE", "Menu · Online ordering"],
      ["TARGET", "Usable on a 3-bar connection"],
      ["STATUS", "Live, in daily use"],
    ],
    img: "/work/bakemart.jpg",
    demo: "https://bakemart.co.ke",
    domain: "bakemart.co.ke",
  },
  {
    n: "02",
    client: "Global Mogul",
    icon: "book",
    place: "Founder & author site",
    need: "An entrepreneurs lab and its founder needed one home for everything they put out — the book, a reading list, talks, and a marketplace.",
    constraint:
      "Four very different jobs on one site. Each had to be easy to find from a phone without the whole thing turning into one long, heavy page on mobile data.",
    spec: [
      ["STACK", "React · TypeScript · Tailwind"],
      ["SCOPE", "Book · Reading list · Talks · Shop"],
      ["TARGET", "Usable on a 3-bar connection"],
      ["STATUS", "Live"],
    ],
    img: "/work/fidel.jpg",
    demo: "https://global-mogul.vercel.app/",
    domain: "global-mogul.vercel.app",
  },
  {
    n: "03",
    client: "Fidel Castrol",
    icon: "cap",
    place: "Student coach · Homa Bay",
    need: "A student success coach needed one place to show his coaching record and start conversations — plus a page for the HubSpot study partners he is looking for.",
    constraint:
      "Two audiences on one small site: students and parents looking for coaching, and people learning HubSpot. Each gets its own page, its own WhatsApp message and a lead-score quiz, without a heavy app behind it.",
    spec: [
      ["STACK", "React · TypeScript · Tailwind"],
      ["SCOPE", "Coaching site · HubSpot page · Quiz"],
      ["TARGET", "Usable on a 3-bar connection"],
      ["STATUS", "Live, in use"],
    ],
    img: "/work/castrol.jpg",
    demo: "https://fidelc.vercel.app/",
    domain: "fidelc.vercel.app",
  },
  {
    n: "04",
    client: "Aspire Safety Academy",
    icon: "cap",
    place: "Food safety training · Kenya",
    need: "A CPD-approved food safety and hygiene trainer needed its courses online — food handlers, kitchen teams and managers learning on their phones, passing an assessment and getting a certificate anyone can check.",
    constraint:
      "A full learning platform — courses, lessons, assessments, certificates and payments — that still works for kitchen staff on mobile data between shifts.",
    spec: [
      ["STACK", "React Router · Supabase · Cloudflare"],
      ["SCOPE", "Courses · Assessments · Certificates · Payments"],
      ["TARGET", "Usable on a 3-bar connection"],
      ["STATUS", "Live"],
    ],
    img: "/work/aspire.jpg",
    demo: "https://aspiresafetyhygienesolutions.co.ke/",
    domain: "aspiresafetyhygienesolutions.co.ke",
  },
];

/* Everything else — self-directed builds, not client engagements. Newest first. */
export const OTHER_BUILDS = [
  {
    title: "Frame Zetu",
    addons: ["catalogue", "builder", "ordering", "accounts", "pay"],
    icon: "image",
    group: "shop",
    tier: "custom",
    tierWhy: "a shop of framed prints, a live frame builder, accounts and checkout",
    kind: "Framing studio · Shop",
    desc: "A Nairobi framing studio: shop the wall, frame your own photo with a live preview, and book a house makeover — M-Pesa, card or cash on delivery.",
    stack: "React · TypeScript · Vite",
    year: "2026",
    demo: "https://framezetuke.vercel.app/",
    img: "/work/framezetu.jpg",
  },
  {
    title: "Cha Bao",
    addons: ["ordering", "bookings", "admin", "pay"],
    icon: "bowl",
    group: "restaurant",
    tier: "custom",
    tierWhy: "online ordering, table bookings and a back-office admin",
    kind: "Asian bistro · Restaurant",
    desc: "Bao, dim sum and tea in Nairobi — order with M-Pesa, card or PayPal, book a table, and an admin for orders, cancellations and refunds.",
    stack: "React · TypeScript · Framer Motion",
    year: "2026",
    demo: "https://chabaokenya.vercel.app/",
    img: "/work/chabao.jpg",
  },
  {
    title: "Kahawa & Crumb",
    addons: ["ordering", "accounts", "tracking", "pay", "customiser"],
    icon: "cup",
    group: "cafe",
    tier: "custom",
    tierWhy: "full ordering, accounts, rewards and six ways to pay",
    kind: "Café · Food ordering",
    desc: "A Nairobi coffee house built like a fast-food app — customise any item, M-Pesa, Airtel or card checkout, Crumbs rewards and live order tracking.",
    stack: "React · Tailwind · Framer Motion",
    year: "2026",
    demo: "https://kahawa-xi.vercel.app/",
    img: "/work/kahawa.jpg",
  },
  {
    title: "Maison Kiatu",
    addons: ["catalogue", "bag", "grading"],
    icon: "shoe",
    group: "shop",
    tier: "custom",
    tierWhy: "a stocked shop with a bag and WhatsApp ordering",
    kind: "Sneaker shop · E-commerce",
    desc: "Pre-owned sneakers in Kilimani — every pair cleaned and graded out of ten, ordered on WhatsApp and paid with M-Pesa.",
    stack: "React · Vite · React Router",
    year: "2026",
    demo: "https://shoeske.vercel.app/",
    img: "/work/kiatu.jpg",
  },
  {
    title: "Jave",
    addons: ["ordering", "bookings", "pay"],
    icon: "flame",
    group: "restaurant",
    tier: "custom",
    tierWhy: "online ordering and table bookings",
    kind: "Restaurant & grill",
    desc: "A fire-led grill in Nairobi — order online with M-Pesa or card, book a table, browse the menu.",
    stack: "React · Vite · Framer Motion",
    year: "2026",
    demo: "https://hotelke.vercel.app/",
    img: "/work/jave.jpg",
  },
  {
    title: "Petal",
    addons: ["builder", "ordering", "zones"],
    icon: "flower",
    group: "florist",
    tier: "custom",
    tierWhy: "bouquet builder, M-Pesa checkout, delivery cutoff",
    kind: "Florist · E-commerce",
    desc: "Same-day flower delivery across Nairobi — build-your-own bouquet, M-Pesa checkout, live delivery cutoff.",
    stack: "React · Vite",
    year: "2026",
    demo: "https://floristke.vercel.app/",
    img: "/work/petal.jpg",
  },
  {
    title: "Haven",
    addons: ["listings", "bookings", "motion"],
    icon: "home",
    group: "homes",
    tier: "custom",
    tierWhy: "property listings and viewing bookings",
    kind: "Real estate",
    desc: "A cinematic property site — full-bleed residences, listings and viewing bookings, no UI framework underneath.",
    stack: "React · TypeScript · Framer Motion",
    year: "2026",
    demo: "https://homeskenya.vercel.app/",
    img: "/work/haven.jpg",
  },
  {
    title: "Kijani Kafe",
    addons: ["gallery"],
    icon: "leaf",
    group: "restaurant",
    tier: "business",
    tierWhy: "menu, story and location over a few pages",
    kind: "Garden bar · Restaurant",
    desc: "A garden bar and restaurant in Milimani, Nakuru — photography-led, but every image had to earn its weight on mobile data.",
    stack: "React · Next.js · Tailwind",
    year: "2026",
    demo: "https://kijani-kafe.vercel.app/",
    img: "/work/kijani.jpg",
  },  {
    title: "Abdulbaqee Gold",
    addons: ["catalogue", "ordering", "accounts"],
    icon: "star",
    group: "shop",
    tier: "custom",
    tierWhy: "a jewellery shop with live gold rates, categories, a wishlist and viewings",
    kind: "Gold & jewellery · Shop",
    desc: "A Lagos gold house: jewellery, chains, watches and bars priced off today's gold rate, with sell & swap, verification and viewings by appointment.",
    stack: "React · Vite",
    year: "2026",
    demo: "https://abdulbaqee-gold.vercel.app/",
    img: "/work/gold.jpg",
  },
];

export const SKILLS = ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vite", "Framer Motion", "Git", "M-Pesa", "Responsive Design"];

/* Prices set 2026-11-08 against what Nairobi freelancers charge: a landing
   page for 15–25k, a business site for 35–60k, a site with ordering and
   M-Pesa checkout for 70k and up. End-of-year offer: about 15% off every
   plan. Every plan: we host, 60% to start and 40% at launch. The
   monthly fee covers updates, fixes and keeping the site online. */
export const OFFER_ENDS = "31 December";
export const PRICING_TIERS = [
  {
    key: "landing",
    name: "Landing Page",
    was: "18,000",
    price: "15,000",
    monthly: "1,000",
    split: ["9,000", "6,000"],
    methods: "M-Pesa",
    tag: "Save KSh 3,000",
    perks: ["Hosting included"],
    blurb: "One sharp page that gets you found and gets you messaged.",
    plus: "WHAT YOU GET",
    features: ["1 page, single layout", "WhatsApp button", "Mobile-first, built for 3 bars", "3-day turnaround"],
    missing: ["No payments", "No extra pages"],
  },
  {
    key: "business",
    name: "Business Site",
    was: "40,000",
    price: "30,000",
    from: true,
    monthly: "1,500",
    split: ["18,000", "12,000"],
    methods: "M-Pesa or bank transfer",
    tag: "Save KSh 10,000",
    featured: true,
    perks: ["Hosting included"],
    blurb: "The full shopfront — menu, story, location and payments.",
    plus: "EVERYTHING IN LANDING, PLUS",
    features: ["Up to 5 pages", "Custom design, not a stock layout", "M-Pesa payments", "7-day turnaround"],
    missing: ["No cart or checkout", "No bookings or accounts"],
  },
  {
    key: "custom",
    name: "Custom Build",
    was: "60,000",
    price: "45,000",
    from: true,
    monthly: "3,000",
    split: ["27,000", "18,000"],
    methods: "M-Pesa or bank transfer",
    tag: "Save KSh 15,000",
    perks: ["Hosting included"],
    blurb: "When the site has to run part of the business, not just describe it.",
    plus: "EVERYTHING IN BUSINESS, PLUS",
    features: ["Cart and M-Pesa checkout", "Bookings, search or listings", "Customer login (with its own database)", "Ongoing support"],
    missing: [],
  },
];

export const PAY_STEPS = [
  { n: "01", title: "Agree the scope", body: "Email us what the business needs. You get a fixed price before any work starts." },
  { n: "02", title: "Pay 60% to start", body: "The deposit books your slot and work begins the same week." },
  { n: "03", title: "Review and approve", body: "You see the design first, then the built site, and sign it off." },
  { n: "04", title: "Pay 40% at launch", body: "The balance is due when the site goes live. We host it; the domain is registered in your name." },
];

/* What a site costs, built up from what it does. Every build starts as a
   custom-designed site of up to 5 pages; each feature adds its own price.
   The base is the Business Site's normal price. The end-of-year offer
   takes 15% off the total, rounded to the nearest 500. */
export const BASE_SITE = ["Custom-designed site, up to 5 pages", 40000];
export const ADDONS = {
  ordering: ["Online ordering & cart, M-Pesa checkout", 20000],
  bookings: ["Table, viewing or session bookings", 8000],
  admin: ["Admin for orders, cancellations & refunds", 15000],
  accounts: ["Customer accounts & rewards", 12000],
  tracking: ["Live order tracking", 8000],
  pay: ["Card, PayPal & Airtel on top of M-Pesa", 6000],
  customiser: ["Item customiser — sizes & extras", 5000],
  catalogue: ["Product catalogue with filters", 10000],
  bag: ["Bag & WhatsApp ordering", 6000],
  grading: ["Condition grade on every item", 2000],
  instalments: ["Instalment plans (Lipa Mdogo Mdogo)", 8000],
  zones: ["Delivery zones & cut-off times", 5000],
  builder: ["Build-your-own configurator", 10000],
  listings: ["Listings with search", 12000],
  motion: ["Motion & cinematic design", 5000],
  gallery: ["Photo gallery, kept light for mobile data", 3000],
  deposits: ["M-Pesa booking deposits", 6000],
  coverage: ["Address search across cities", 10000],
  categories: ["Multi-category browsing", 6000],
  profiles: ["Accounts & profiles", 12000],
  matching: ["Mutual-interest matching", 15000],
  gated: ["WhatsApp contact unlocked on a match", 5000],
};
export const ksh = (n) => `KSh ${n.toLocaleString("en-US")}`;
export const priceOf = (b) => {
  const lines = [BASE_SITE, ...b.addons.map((k) => ADDONS[k])];
  const total = lines.reduce((sum, [, v]) => sum + v, 0);
  const off = Math.round((total * 0.15) / 500) * 500;
  return { lines, total, off, now: total - off };
};

export const TIER_NAME = { landing: "Landing Page", business: "Business Site", custom: "Custom Build" };

export const PROCESS_STEPS = [
  { n: "01", title: "Discover", desc: "Understand the business, the customers, and what the site actually has to do." },
  { n: "02", title: "Design", desc: "A layout reviewed with you before a line of code gets written." },
  { n: "03", title: "Build", desc: "Responsive code, tested on the kind of connection your customers actually use." },
  { n: "04", title: "Launch", desc: "Live, monitored, and handed over with everything you need to keep running it." },
];

export const WHY_POINTS = [
  {
    title: "Be found when you are closed",
    body: "Customers search before they buy. A site puts the menu, the hours and the location in front of them at 11pm, when nobody is answering the phone.",
  },
  {
    title: "Look like a real business",
    body: "A clean, quick site does the same job as a swept floor. People decide whether to trust you before they ever walk in.",
  },
  {
    title: "Own the channel",
    body: "Social feeds are rented and temporary. A site is yours — the message, the look, the customer list.",
  },
  {
    title: "Built for the connection here",
    body: "Most of your customers are on mobile data, often outside the good coverage. A heavy site loses them before it ever loads.",
  },
];

/* Only figures that can be pointed at. Two are counted from the work
   data; two are stated as targets because they have not been measured
   on a fixed rig yet. */
export const LIVE_COUNT = CASE_STUDIES.length + OTHER_BUILDS.filter((b) => b.demo?.startsWith("http")).length;
export const PROOF = [
  { value: CASE_STUDIES.length, label: "Clients", note: "sites live and in use" },
  { value: LIVE_COUNT, label: "Sites live", note: "client + self-directed" },
  { text: "< 2s", label: "Typical load, 3G", note: "target, not a lab figure" },
  { text: "< 2h", label: "Usual reply time", note: "email, working days" },
];

/* Every "talk to us" link opens an email to us, with the message already
   written. No phone number is published; people request a call on the Contact page. */
export const mailLink = (text, subject = "Enquiry from tessy.co.ke") =>
  `mailto:hello@tessy.co.ke?subject=${encodeURIComponent(subject)}${text ? `&body=${encodeURIComponent(text)}` : ""}`;

/* Phone-size screenshot of the same site. */
export const phone = (img) => img.replace("/work/", "/work/m/");

export const NAV = [
  { to: "/work", label: "Work" },
  { to: "/ads", label: "Ads" },
  { to: "/rates", label: "Rates" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

/* Shelves of builds by kind of business, like a recipe site's categories. */
export const WORK_SHELVES = [
  { id: "food", title: "Restaurants & cafés", icon: "utensils", groups: ["restaurant", "cafe"] },
  { id: "shops", title: "Shops & delivery", icon: "bag", groups: ["shop", "florist"] },
  { id: "more", title: "Homes, studios & apps", icon: "home", groups: ["homes", "studio", "platform"] },
];

/* The category row under the header. */
export const CATEGORIES = [
  { to: "/work", label: "All work" },
  { to: "/work#clients", label: "Client sites", icon: "star" },
  { to: "/work#food", label: "Restaurants & cafés", icon: "utensils" },
  { to: "/work#shops", label: "Shops", icon: "bag" },
  { to: "/work#more", label: "Homes & apps", icon: "home" },
  { to: "/ads", label: "Ad campaigns", icon: "image" },
  { to: "/rates", label: "Prices", icon: "tag" },
];

/* Each project's little avatar: its initial on a tint drawn from the
   picture's colour family, so the card footers echo the photos. */
const TINTS = [
  ["#FFE6A8", "#5C4300"],
  ["#D9F0D3", "#1E4D1A"],
  ["#FFD6CC", "#6B2112"],
  ["#D6E4FF", "#18326B"],
  ["#EADBFF", "#3E1E6B"],
  ["#D4F1EE", "#0F4A44"],
];
export const avatarFor = (name, icon, i = 0) => {
  const [bg, fg] = TINTS[(name.charCodeAt(0) + i) % TINTS.length];
  return { letter: name[0], icon, bg, fg };
};
export const TIER_SHORT = { landing: "Landing", business: "Business", custom: "Custom" };

/* Ad campaigns — concept work, not client engagements.
   Each piece: [file, headline, format]. Files live in /public/ads/<key>/,
   with a smaller copy in /s/ for the grid. Posters are rendered by
   tools/posters from Pexels photos; "Video" pieces are voiced MP4 adverts
   (rendered by tools/reels) with a JPEG poster frame in /s/. */
export const AD_CAMPAIGNS = [
  {
    key: "stage46",
    n: "01",
    name: "Chew",
    icon: "burger",
    sector: "Chicken & burgers · Nairobi",
    brief: "Chicken and burgers. Big prices, hot food, order by phone.",
    voice: "Cream, brown and mustard. Heavy type, one italic word.",
    palette: ["#FFF6E8", "#2B1206", "#FFB81C", "#C8321E"],
    cover: "01-crispy-chicken-burger",
    videoLength: "17s",
    pieces: [
      ["01-crispy-chicken-burger", "Crispy chicken burger, 450/=", "Feed 4:5"],
      ["advert", "Video ad", "Video 9:16"],
      ["02-two-burgers-one-price", "2 burgers, 1 price", "Feed 4:5"],
      ["03-family-feast", "8 pieces + chips & 2 Cokes", "Feed 4:5"],
      ["04-wings-on-fire", "Wings on fire", "Feed 4:5"],
      ["05-the-fare", "The menu", "Feed 4:5"],
      ["06-free-coke", "Free Coke with any combo", "Feed 4:5"],
      ["07-lunch-sorted", "Lunch, sorted — 400/=", "Feed 4:5"],
      ["08-every-stop", "Free delivery to your door", "Feed 4:5"],
    ],
  },
  {
    key: "slice",
    n: "02",
    name: "peeza",
    icon: "pizza",
    sector: "Pizza & delivery · Nairobi",
    brief: "Pizza with a weekly rhythm: Tuesday deals, lunch slices, party packs.",
    voice: "Cream, tomato and dark brown.",
    palette: ["#FFF3E9", "#2A120C", "#FF6A3D", "#D93A1E"],
    cover: "01-large-pepperoni",
    pieces: [
      ["01-large-pepperoni", "Large pepperoni + free Coke", "Feed 4:5"],
      ["02-tuesday-two-for-one", "Buy a large, get a medium free", "Feed 4:5"],
      ["03-weekend-deal", "2 large pizzas + soda, 2,200", "Feed 4:5"],
      ["04-door-in-30", "Hot at your door in 30", "Feed 4:5"],
      ["05-the-menu", "The menu", "Feed 4:5"],
      ["06-lunch-slice", "Lunch slice, 150/=", "Feed 4:5"],
      ["07-fired-at-400", "Fired at 400°C", "Feed 4:5"],
      ["08-party-pack", "Party pack — 4 large, 4,000", "Feed 4:5"],
    ],
  },
  {
    key: "lineup",
    n: "03",
    name: "kinyozi",
    icon: "scissors",
    sector: "Barbershop · Nairobi",
    brief: "Fades, beards and kids' cuts, with the price on every post.",
    voice: "Cool grey, navy and barber red.",
    palette: ["#F1F2F4", "#0F1A2E", "#FF5446", "#1D4ED8"],
    cover: "01-fresh-fade-friday",
    videoLength: "16s",
    pieces: [
      ["01-fresh-fade-friday", "Fresh fade Friday, 500/=", "Feed 4:5"],
      ["advert", "Video ad", "Video 9:16"],
      ["02-bring-a-friend", "Bring a friend — 2 cuts, 800/=", "Feed 4:5"],
      ["03-the-full-service", "Fade, beard & hot towel — 900/=", "Feed 4:5"],
      ["04-walk-ins-till-9", "Walk-ins till 9pm", "Feed 4:5"],
      ["05-the-menu", "The menu", "Feed 4:5"],
      ["06-open-7-days", "Open 7 days", "Feed 4:5"],
      ["07-beards-handled", "Beards, handled — 300/=", "Feed 4:5"],
      ["08-kids-saturdays", "Kids cuts, Saturdays", "Feed 4:5"],
    ],
  },
  {
    key: "glow",
    n: "04",
    name: "Bella",
    icon: "star",
    sector: "Nails, lashes & braids · Nairobi",
    brief: "Nails, lashes and braids in Kilimani.",
    voice: "Blush, plum and an italic serif.",
    palette: ["#FDF1F3", "#3B1430", "#F5A9C0", "#B03A73"],
    cover: "01-gel-nails",
    pieces: [
      ["01-gel-nails", "Gel nails from 800/=", "Feed 4:5"],
      ["02-mani-pedi-wednesday", "Mani + pedi Wednesdays, 1,500/=", "Feed 4:5"],
      ["03-lash-lift", "Lash lift, 1,200/=", "Feed 4:5"],
      ["04-knotless-braids", "Knotless braids from 2,500/=", "Feed 4:5"],
      ["05-price-list", "Price list", "Feed 4:5"],
      ["06-bridal-glam", "Bridal glam — now booking", "Feed 4:5"],
      ["07-bring-your-pinterest", "Bring your Pinterest", "Feed 4:5"],
      ["08-first-visit", "First visit, 20% off", "Feed 4:5"],
    ],
  },
  {
    key: "iron",
    n: "05",
    name: "gymm",
    icon: "dumbbell",
    sector: "Gym · Nairobi",
    brief: "What it costs and when it's open, loud and clear.",
    voice: "Black-and-white photos, condensed capitals, one red-orange.",
    palette: ["#000000", "#FFFFFF", "#FF3B1F", "#999999"],
    cover: "01-no-joining-fee",
    pieces: [
      ["01-no-joining-fee", "No joining fee in November", "Feed 4:5"],
      ["02-train-two-pay-one", "Train 2, pay 1", "Feed 4:5"],
      ["03-six-am-class", "6am class, 500/=", "Feed 4:5"],
      ["04-personal-training", "Personal training — 4 sessions", "Feed 4:5"],
      ["05-price-list", "Price list", "Feed 4:5"],
      ["06-start-light", "First week free", "Feed 4:5"],
      ["07-five-to-ten", "Open 5am to 10pm", "Feed 4:5"],
      ["08-first-week-free", "First week free", "Feed 4:5"],
    ],
  },
  {
    key: "latch",
    n: "06",
    name: "haven",
    icon: "key",
    sector: "Rentals · Nairobi",
    brief: "Rentals with real photos, prices and no viewing fee.",
    voice: "Forest green, cream and sand.",
    palette: ["#F3EEE5", "#1C3A2E", "#E7C07A", "#B5552F"],
    cover: "01-viewing-fee-zero",
    videoLength: "21s",
    pieces: [
      ["01-viewing-fee-zero", "Viewing fee: zero", "Feed 4:5"],
      ["advert", "Video ad", "Video 9:16"],
      ["02-no-agent-drama", "No agent drama", "Feed 4:5"],
      ["03-two-bed-kileleshwa", "2 bed, Kileleshwa — 45K", "Feed 4:5"],
      ["04-checked-in-person", "Every listing checked in person", "Feed 4:5"],
      ["05-this-week", "This week's homes", "Feed 4:5"],
      ["06-twelve-units-left", "New block — 12 units left", "Feed 4:5"],
      ["07-deposit-split", "Deposit, split in two", "Feed 4:5"],
      ["08-sunlight-included", "Sunlight included", "Feed 4:5"],
    ],
  },
];

/* Posters only: the voiced video ads are kept in the files but not offered for now. */
export const AD_COUNT = AD_CAMPAIGNS.reduce((n, c) => n + c.pieces.filter(([, , format]) => !format.startsWith("Video")).length, 0);
export const adSrc = (key, file, small = false) => `/ads/${key}/${small ? "s/" : ""}${file}.webp`;
export const adVideo = (key, file) => ({ src: `/ads/${key}/${file}.mp4`, poster: `/ads/${key}/s/${file}.jpg` });
export const isVideo = (format) => format.startsWith("Video");

/* What a client gets — the route, stop by stop. */
export const SERVICES = [
  { n: "01", title: "Websites", body: "Landing pages to full shopfronts, built to load on mobile data." },
  { n: "02", title: "Ad campaigns", body: "Feed posts, stories and billboards with one idea running through them." },
  { n: "03", title: "Ordering & M-Pesa", body: "Menus, carts, bookings and checkout wired to how Kenya pays." },
  { n: "04", title: "Hosting & upkeep", body: "We host it and keep it running for a monthly fee. The domain and database are yours." },
];

/* Ad design packages, priced the way design work is sold in Nairobi:
   per poster, as a monthly content plan, or as a one-off campaign.
   Same terms as the sites: 60% to start, 40% on delivery (monthly is paid
   up front each month). Ad spend on Meta/TikTok is never included.
   "eg" names the concept campaign built at that level. */
export const AD_TIERS = [
  {
    key: "single",
    name: "Single Poster",
    price: "1,000",
    unit: "per poster",
    blurb: "One poster for your offer.",
    features: ["For Instagram, Facebook or Status", "Your logo and colours", "Ready in 2 days"],
  },
  {
    key: "monthly",
    name: "Monthly Content",
    was: "10,500",
    price: "9,000",
    unit: "per month",
    blurb: "A month of posts, ready to upload.",
    features: ["12 posts + 4 stories", "Same look all month", "We plan it with you", "Stop anytime, a month's notice"],
  },
  {
    key: "campaign",
    name: "Brand Campaign",
    was: "21,000",
    price: "18,000",
    unit: "one-off · up to 10 pieces",
    featured: true,
    blurb: "Posts, stories and a billboard for one launch.",
    features: ["Posts and stories", "Billboard or banner", "Logo cleaned up", "Ready in 7 days"],
    eg: ["kinyozi", "haven"],
  },
  {
    key: "full",
    name: "Full Campaign",
    was: "30,000",
    price: "25,000",
    unit: "one-off · up to 18 pieces",
    blurb: "Everything for a launch.",
    features: ["Posts, stories and billboard", "Logo and stickers", "Menu or price board", "Ready in 10 days"],
    eg: ["Chew"],
  },
];

export const AD_TERMS = "Boosting posts on Instagram or TikTok is paid separately, to them.";
export const AD_BUNDLE = "KSh 5,000 off with any website.";

/* ---------- the typographic site ----------
   Copy for the redesign, in the studio's own words from the pages above. Anything
   not yet known is shown as a PLACEHOLDER rather than guessed. */
export const PLACEHOLDER = "Placeholder";
export const LOCATION = "All over Kenya";
export const LINE = "Websites, apps and ad campaigns for businesses all over Kenya.";

export const SITE_NAV = [
  { to: "/work", label: "Work" },
  { to: "/ads", label: "Ads" },
  { to: "/rates", label: "Prices" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

/* Where each client is and what kind of business it is. */
/* Client logos as round badges. BakeMart and Aspire are their own logos;
   Fidel's and Global Mogul's we designed. */
export const CLIENT_BADGES = [
  { name: "BakeMart", logo: "/work/logos/bakemart.webp", url: "https://bakemart.co.ke" },
  { name: "Fidel Castrol", logo: "/work/logos/fidel.svg", url: "https://fidelc.vercel.app/" },
  { name: "Global Mogul", logo: "/work/logos/global-mogul.svg", url: "https://global-mogul.vercel.app/" },
  { name: "Aspire", logo: "/work/logos/aspire.webp", url: "https://aspiresafetyhygienesolutions.co.ke/" },
];

/* Approved by Fidel Castro (2026-12-12). */
export const REVIEWS = [
  { who: "Fidel Castro", for: "Fidel Castrol", dp: "/work/logos/fidel.svg", stars: 5, quote: "Tessy built my coaching site fast and it looks professional. Students and partners find me in one place now." },
  { who: "Fidel Castro", for: "Global Mogul", dp: "/work/logos/global-mogul.svg", stars: 5, quote: "The book, the talks and the marketplace finally live in one clean site. It works great on a phone." },
];

export const CASE_META = {
  "BakeMart Coffee House": { sector: "Coffee house", location: "Nakuru" },
  "Global Mogul": { sector: "Founder & author", location: PLACEHOLDER },
  "Fidel Castrol": { sector: "Student coaching", location: "Homa Bay" },
  "Aspire Safety Academy": { sector: "Learning platform (LMS)", location: "Kenya" },
};

/* Counts taken from the data above, so they stay true as work is added. */
export const FACTS = [
  { value: CASE_STUDIES.length, label: "client sites, live and in use" },
  { value: OTHER_BUILDS.filter((b) => b.demo?.startsWith("http")).length, label: "demo sites, all live" },
  { value: AD_COUNT, label: "ad pieces across six concept brands" },
];

/* Every kind of site and app we take on. Shown as cards on the home page. */
export const SITE_TYPES = [
  { name: "Business sites", body: "Who you are, what you sell, where.", size: "is-big" },
  { name: "Online shops", body: "Cart, M-Pesa, stock and orders." },
  { name: "Learning platforms (LMS)", body: "Courses, quizzes, progress.", size: "is-tall" },
  { name: "Information sites", body: "NGOs, churches, campaigns." },
  { name: "School sites", body: "Admissions, fees, notices." },
  { name: "Restaurants & ordering", body: "Menus and orders online.", size: "is-wide" },
  { name: "Bookings & appointments", body: "Pick a slot, pay the deposit." },
  { name: "Listings & marketplaces", body: "Property, cars, jobs." },
  { name: "Web & mobile apps", body: "Accounts and dashboards.", size: "is-wide" },
  { name: "Landing pages", body: "One page, one offer." },
  {
    name: "Tools & automation",
    body: "The jobs nobody should do by hand. WhatsApp that answers for you — order confirmations, booking reminders, replies after hours, a catalogue customers can browse in the chat — plus M-Pesa payment reminders, a daily sales report and stock alerts.",
    size: "is-full",
  },
];

/* Who owns what. We build and host; everything with the business's name
   on it stays in the business's name. */
export const OWNERSHIP = {
  ours: "We host the site and keep it running.",
  theirs: "The domain, database and any paid services are yours — registered in your name, on your account.",
};

/* What can be ordered. "from" is the starting price in shillings, taken from
   the plans above (Landing Page, Business Site, Custom Build) and the ad
   price list; null means it is quoted once we know the job. */
/* Graphic design and branding. Starting prices — set by Tessy, change them
   here and they change everywhere (home, Prices, Services menu, Order). */
export const DESIGN = [
  { key: "logo", name: "Logo design", icon: "pen", from: 3500, blurb: "Your logo in colour, black and white, and as an app icon.", kinds: ["Wordmark", "Icon", "Badge", "Monogram", "Mascot", "Refresh my old logo"] },
  { key: "brandkit", name: "Brand kit", icon: "star", from: 12000, blurb: "Logo, colours, fonts, rules and ready-made templates.", kinds: ["Colours & fonts", "Brand rules PDF", "Social templates", "Full kit"] },
  { key: "flyer", name: "Flyers & brochures", icon: "image", from: 1000, unit: "a side", blurb: "Print-ready at any size, with bleed.", kinds: ["A5 flyer", "A4 poster", "Trifold brochure", "Menu", "Price list"] },
  { key: "profile", name: "Company profile", icon: "book", from: 8000, blurb: "Up to 12 pages, for print and PDF.", kinds: ["Print booklet", "PDF", "Pitch deck", "Catalogue"] },
  { key: "cards", name: "Business cards & stationery", icon: "tag", from: 1500, blurb: "Cards, letterhead and an email signature.", kinds: ["Business cards", "Letterhead", "Email signature", "ID badges", "Invoice & receipt"] },
  { key: "packaging", name: "Packaging & labels", icon: "bag", from: 4000, blurb: "Labels, boxes and stickers for your product.", kinds: ["Jar & bottle labels", "Boxes", "Stickers", "Bags", "Hang tags"] },
  { key: "event", name: "Event branding", icon: "flame", from: 6000, blurb: "Banner, roll-up, backdrop and badges.", kinds: ["Roll-up banner", "Backdrop", "Badges", "Tickets", "Event posters"] },
  { key: "seo", name: "SEO & Google setup", icon: "search", from: 8000, blurb: "Google Business profile, page titles, sitemap, Search Console.", kinds: ["Google Business profile", "Google Maps pin", "Search Console", "Page titles"] },
];

/* Running the marketing, not only making it. Ad spend is the client's own,
   paid straight to Meta, TikTok or Google. */
export const MARKETING = [
  { key: "social", name: "Social media management", icon: "heart", from: 15000, unit: "a month", blurb: "We post, write the captions and reply. Instagram, TikTok, Facebook." },
  { key: "metaads", name: "Meta & TikTok ads", icon: "live", from: 10000, unit: "a month", blurb: "We set up, run and tune your paid ads. Ad spend is yours." },
  { key: "googleads", name: "Google Ads", icon: "search", from: 10000, unit: "a month", blurb: "Show up when people search for what you sell." },
  { key: "emailwa", name: "Email & WhatsApp campaigns", icon: "sound", from: 6000, unit: "a month", blurb: "Offers and news to customers who said yes." },
  { key: "plan", name: "Marketing plan", icon: "star", from: 8000, blurb: "Who to reach, where, what to post, and a monthly budget." },
];

/* The five things we do: Home's list and the Services menu. */
export const WHAT_WE_DO = [
  { name: "Websites", line: "Business sites, shops, bookings and schools.", to: "/rates#sites", icon: "home" },
  { name: "Apps & tools", line: "Platforms, dashboards and WhatsApp automation.", to: "/order", icon: "device" },
  { name: "Design & branding", line: "Logos, brand kits, print and packaging.", to: "/work#design", icon: "pen" },
  { name: "Ads", line: "Posters and campaigns for social.", to: "/ads", icon: "image" },
  { name: "Marketing", line: "We run your socials and paid ads.", to: "/rates#marketing", icon: "heart" },
];

export const PACKAGES = [
  { key: "business", group: "Websites", name: "Business site", icon: "home", from: 30000, blurb: "Who you are, what you sell, where to find you." },
  { key: "restaurant", group: "Websites", name: "Restaurant site", icon: "utensils", from: 30000, blurb: "Menu, photos, location and WhatsApp orders." },
  { key: "school", group: "Websites", name: "School site", icon: "cap", from: 30000, blurb: "Admissions, fees, notices and departments." },
  { key: "info", group: "Websites", name: "Information site", icon: "book", from: 30000, blurb: "Campaigns, NGOs, churches, community projects." },
  { key: "landing", group: "Websites", name: "Landing page", icon: "star", from: 15000, blurb: "One page, one offer." },
  { key: "shop", group: "Platforms & apps", name: "Online shop", icon: "bag", from: 45000, blurb: "Cart, M-Pesa and card checkout, stock and orders." },
  { key: "lms", group: "Platforms & apps", name: "Learning platform (LMS)", icon: "cap", from: 45000, blurb: "Courses, quizzes, certificates and payments." },
  { key: "bookings", group: "Platforms & apps", name: "Bookings site", icon: "clock", from: 45000, blurb: "Pick a slot, pay the deposit, get reminders." },
  { key: "listings", group: "Platforms & apps", name: "Listings & marketplace", icon: "search", from: 45000, blurb: "Property, cars, jobs — search and filter." },
  { key: "app", group: "Platforms & apps", name: "Web or mobile app", icon: "device", from: 45000, blurb: "Accounts and dashboards that run the business." },
  { key: "automation", group: "Platforms & apps", name: "Tools & WhatsApp automation", icon: "key", from: null, blurb: "Order confirmations, reminders, reports, alerts." },
  { key: "poster", group: "Ads", name: "Poster", icon: "image", from: 1000, unit: "each", blurb: "One feed post or story for one offer." },
  { key: "monthly", group: "Ads", name: "Monthly content", icon: "image", from: 9000, unit: "a month", blurb: "12 posts and 4 stories a month." },
  { key: "campaign", group: "Ads", name: "Brand campaign", icon: "flame", from: 18000, blurb: "Posts, stories and a billboard." },
  ...DESIGN.map((d) => ({ ...d, group: "Design & branding" })),
  ...MARKETING.map((d) => ({ ...d, group: "Marketing" })),
];

/* Looks to start from on the order form. The swatches only illustrate the
   feel; the real colours come from the business. */
export const STYLES = [
  { key: "clean", name: "Clean & light", swatch: ["#ffffff", "#111111", "#2433ff"] },
  { key: "bold", name: "Bold & colourful", swatch: ["#ff6a3d", "#ffd23f", "#111111"] },
  { key: "dark", name: "Dark & premium", swatch: ["#111111", "#c9a227", "#f2f2f2"] },
  { key: "warm", name: "Warm & natural", swatch: ["#f3e9dc", "#0b6e45", "#8a4b2a"] },
];

/* How clients can pay, all through Paystack. Keep in step with the channels
   switched on in the Paystack dashboard. Logos: Visa and Airtel from Simple
   Icons (CC0), M-Pesa and Paystack from Wikimedia Commons (public domain),
   Mastercard's two-circle mark drawn to its brand colours. */
export const PAY_METHODS = [
  { name: "M-Pesa", logo: "/pay/mpesa.svg" },
  { name: "Airtel Money", logo: "/pay/airtel.svg", label: "Airtel Money" },
  { name: "Visa", logo: "/pay/visa.svg" },
  { name: "Mastercard", logo: "/pay/mastercard.svg" },
];
