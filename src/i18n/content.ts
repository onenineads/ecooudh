// Shared English copy for the EcoOudh site.
// Facts are taken from the existing ecooudh.com site; nothing here should be invented.

export type Locale = "en";
export type ProductSlug =
  | "agarwood-chips"
  | "agarwood-oil"
  | "agarwood-incense-sticks"
  | "agarwood-perfume";

export const PRODUCT_SLUGS: ProductSlug[] = [
  "agarwood-chips",
  "agarwood-oil",
  "agarwood-incense-sticks",
  "agarwood-perfume",
];

export const CONTACT = {
  email: "info@ecoagri.in",
  addressEn: "EcoOudh, Kacharihat, Bongaon, Golaghat, Assam – 785702, India",
  social: [
    { name: "Instagram", href: "https://www.instagram.com/ecooudh/" },
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61572336488886" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/113135000/" },
    { name: "YouTube", href: "https://www.youtube.com/@EcoOudh" },
    { name: "X", href: "https://x.com/EcoOudh" },
  ],
  whatsapp: "917510573800" as string,
};

type Product = {
  name: string;
  short: string;
  tagline: string;
  intro: string[];
  details: { title: string; text: string }[];
};

const en = {
  nav: {
    home: "Home",
    products: "Our Oudh",
    about: "Our Story",
    sustainability: "Sustainability",
    people: "Our People",
    vision: "Vision",
    contact: "Contact",
    inquire: "Inquire",
    menu: "Menu",
    close: "Close",
  },
  common: {
    explore: "Shop",
    breadcrumbHome: "Home",
    related: "Continue Exploring",
    relatedTitle: "More from the collection",
    learnMore: "Learn more",
  },
  home: {
    heroEyebrow: "Natural Agarwood · Northeast India",
    heroTitle: "The True Essence of Oudh.",
    heroText: "Discover naturally formed agarwood, rooted in tradition and shaped by nature.",
    heroCta: "Explore Our Oudh",
    heroCta2: "Discover Our Story",
    scroll: "Scroll",
    introEyebrow: "The EcoOudh Philosophy",
    introTitle: "Nature Creates. Tradition Preserves.",
    introText: [
      "EcoOudh is a premium agarwood house dedicated to the timeless beauty of original, naturally formed oudh.",
      "Rooted in tradition and guided by responsible stewardship, we bring authentic agarwood from the forests and communities of Northeast India to the world.",
    ],
    introCta: "Discover Our Story",
    pillars: [
      { title: "Pure", text: "A commitment to the natural character and quality of agarwood." },
      { title: "Natural", text: "An appreciation for the processes through which agarwood develops over time." },
      { title: "Authentic", text: "A focus on genuine origins, responsible sourcing, and transparent brand storytelling." },
    ],
    collectionEyebrow: "The Collection",
    collectionTitle: "Discover the World of Oudh.",
    originEyebrow: "Northeast India",
    originTitle: "Rooted in the Land. Guided by Nature.",
    originText: [
      "Our agarwood comes from Northeast India — a region of extraordinary biodiversity and home to indigenous communities whose knowledge of the forest has been passed down for generations.",
      "We work alongside communities in Assam, Tripura and Nagaland, connecting ancient traditions with a modern, global appreciation for authentic oudh.",
    ],
    originCta: "Our Story",
    natureEyebrow: "Responsibility",
    natureTitle: "Respecting Nature. Preserving Heritage.",
    natureSteps: [
      { title: "Cultivate", text: "Families grow Agar trees on their own land, alongside existing crops." },
      { title: "Process", text: "A community-owned facility for primary processing and oil distillation is part of our model." },
      { title: "Partner", text: "We seek ethical buyers in fragrance and wellness, with transparent and fair pricing." },
    ],
    natureCta: "Explore Sustainability",
    experienceTitle: "A Fragrance Beyond the Ordinary.",
    experienceText: "Explore the depth, character, and heritage of natural agarwood.",
    experienceCta: "Explore Our Collection",
  },
  inquiry: {
    title: "Looking for Authentic Oudh?",
    text: "Connect with EcoOudh to explore our collection and discuss wholesale or distribution inquiries.",
    cta: "Make an Inquiry",
    cta2: "Contact Us",
  },
  footer: {
    about: "A premium agarwood house bringing naturally formed oudh from the forests and communities of Northeast India.",
    products: "Our Oudh",
    company: "Company",
    contact: "Contact",
    follow: "Follow",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    rights: "All rights reserved.",
  },
  productsPage: {
    eyebrow: "Our Oudh",
    title: "The Collection.",
    text: "Four expressions of one rare material — each shaped by the slow, natural formation of agarwood.",
    introTitle: "What is natural agarwood?",
    introText: [
      "True oudh forms when the Aquilaria tree naturally develops resin over many years, often in response to its environment. The process can take decades.",
      "At EcoOudh we focus on naturally formed oudh — valued for its depth, warmth and complexity — rather than artificially induced or chemically inoculated agarwood.",
    ],
    wholesaleTitle: "Wholesale & Distribution",
    wholesaleText: "We welcome conversations with distributors, perfumers and fragrance houses worldwide.",
  },
  products: {
    "agarwood-chips": {
      name: "Agarwood Chips",
      short: "Naturally resinous chips, prized for their deep aroma when warmed.",
      tagline: "The wood, in its original form.",
      intro: [
        "Agarwood chips are oudh at its most elemental — fragments of resin-rich Aquilaria wood, kept in their natural state.",
        "Warmed on charcoal or an electric burner in the traditional way, the resin slowly releases a deep, layered aroma that has perfumed homes and gatherings for centuries.",
      ],
      details: [
        { title: "Natural wood", text: "Pieces of Aquilaria wood in which resin has formed naturally over time." },
        { title: "Resin character", text: "Darker veins mark where resin has developed, giving each piece its own depth." },
        { title: "Traditional use", text: "Burned slowly in a mabkhara or incense burner to scent rooms, clothing and hospitality." },
      ],
    },
    "agarwood-oil": {
      name: "Agarwood Oil",
      short: "Distilled using traditional slow methods to preserve the full character of agarwood.",
      tagline: "Patience, distilled.",
      intro: [
        "Agarwood oil — dehn al oudh — is drawn from resinous wood through slow, traditional distillation.",
        "The method is unhurried by design, allowing the oil to carry the full warmth and complexity of the wood it comes from.",
      ],
      details: [
        { title: "Distillation tradition", text: "Prepared using traditional slow distillation methods." },
        { title: "Character", text: "A concentrated expression of agarwood — rich, deep and long-lasting on the skin." },
        { title: "Use", text: "Applied in small amounts as a personal fragrance, or used by perfumers as a precious raw material." },
      ],
    },
    "agarwood-incense-sticks": {
      name: "Agarwood Incense Sticks",
      short: "A rich, soothing and deeply luxurious aroma for everyday ritual.",
      tagline: "A quiet ritual.",
      intro: [
        "Oudh incense sticks offer an accessible way to bring the aroma of agarwood into daily life.",
        "Lit for a moment of stillness, a gathering, or simply to scent a room, they release a rich and soothing fragrance.",
      ],
      details: [
        { title: "Fragrance experience", text: "Rich, soothing and deeply luxurious." },
        { title: "Intended use", text: "Meditation, prayer, relaxation, or as a gentle home fragrance." },
        { title: "Simplicity", text: "No burner or charcoal needed — light the tip and let it smoulder." },
      ],
    },
    "agarwood-perfume": {
      name: "Agarwood Perfume",
      short: "Crafted with rich agarwood for a refined and lasting fragrance.",
      tagline: "Oudh, worn.",
      intro: [
        "Agarwood perfume carries the character of oudh into a refined, wearable fragrance.",
        "It is an expression of EcoOudh's identity — warm, considered and rooted in natural agarwood.",
      ],
      details: [
        { title: "Fragrance experience", text: "Built around the warmth and depth of agarwood." },
        { title: "Presentation", text: "Presented with understated care, befitting a precious material." },
        { title: "Identity", text: "A signature of the EcoOudh house." },
      ],
    },
  } as Record<ProductSlug, Product>,
  about: {
    eyebrow: "Our Story",
    title: "A house devoted to true oudh.",
    text: "Preserving the authenticity of natural oudh while creating meaningful opportunity for the communities of Northeast India.",
    introTitle: "Who we are",
    introText: [
      "EcoOudh is a premium agarwood house dedicated to preserving the authenticity of natural oudh while creating meaningful economic opportunities for indigenous communities in Northeast India.",
      "Our work is grounded in two commitments: protecting the integrity of original, naturally occurring agarwood, and creating sustainable livelihoods for the tribal communities who steward these forests.",
    ],
    natureTitle: "The rare treasure",
    natureText: [
      "True oudh is one of the most precious natural aromatic materials in the world. It forms when the Aquilaria tree naturally develops resin over many years.",
      "This process can take decades, resulting in agarwood of extraordinary depth, warmth and complexity. We work with naturally formed oudh — never artificially induced or chemically inoculated agarwood.",
    ],
    regionTitle: "Northeast India",
    regionText: [
      "Often called the 'Eight Sisters', Northeast India is one of the world's most vibrant biodiversity hotspots and home to hundreds of indigenous communities, each with a heritage deeply interwoven with the land.",
      "Agriculture, weaving, bamboo craft, woodwork and a deep reverence for nature shape life across the region.",
    ],
    peopleTitle: "People & communities",
    peopleText: [
      "EcoOudh is a collaborative journey with the indigenous communities of Northeast India. We partner with the Mising community in Assam, Naga communities in Nagaland, and the Reang (Bru) community in Tripura.",
      "Our approach rests on one principle: sustainable development must be led by community values, and should enhance — not diminish — the identity of the people we work alongside.",
    ],
    philosophyTitle: "Our philosophy",
    philosophyText: "Through responsible sourcing and transparent partnerships, EcoOudh connects ancient traditions with a modern, global appreciation for authentic agarwood. EcoOudh also supports the initiatives of the Eco-Agri Research Foundation.",
    cta: "Explore Our Oudh",
  },
  sustainability: {
    eyebrow: "Sustainability & Traceability",
    title: "Every tree planted uplifts a family and restores a forest.",
    text: "A community-centred agroforestry model, designed for lasting impact on people and land.",
    modelTitle: "Our model",
    model: [
      { title: "Agroforestry at home", text: "Families cultivate Agar trees on their own land, integrated with existing crops. We provide saplings and training in sustainable techniques." },
      { title: "Community processing", text: "We aim to establish a local, community-owned facility for primary processing and oil distillation, so more value stays within the community." },
      { title: "Ethical partnerships", text: "We build partnerships with ethical buyers in the fragrance and wellness industries, with transparent and fair pricing." },
    ],
    commitmentsTitle: "Our commitments",
    commitments: [
      { title: "Economic empowerment", items: ["Steady, year-round income for tribal families", "Women-led cooperatives managing processing units", "Youth trained in agri-based entrepreneurship"] },
      { title: "Conservation & reforestation", items: ["Communities as custodians of living forests", "Replanting for long-term ecological resilience", "Landscape-level regeneration in flood-prone regions"] },
      { title: "Cultural preservation", items: ["Natural livelihoods that reduce youth migration", "Traditions, crafts and community life kept intact"] },
    ],
    traceTitle: "Traceability",
    traceText: "We aim to keep a clear line from the tree to the finished product. For documentation relating to a specific product or order, please contact us directly.",
    cta: "Request Information",
  },
  vision: {
    eyebrow: "Vision",
    title: "A global reference for authentic natural agarwood.",
    statement: "To establish EcoOudh as a global reference for authentic natural agarwood, while creating sustainable livelihoods for indigenous communities and protecting the forests that make oudh possible.",
    body: [
      "Our vision is a self-reliant community in a thriving ecosystem.",
      "We envision a future where the Mising and other tribal communities lead the global market for ethical agarwood — where economic prosperity reinforces cultural identity, where the local ecosystem grows healthier, and where this work becomes a replicable model for indigenous-led sustainable development.",
    ],
    cta: "Explore Our Oudh",
    cta2: "Contact Us",
  },
  contact: {
    eyebrow: "Contact",
    title: "Begin a conversation.",
    text: "For product inquiries, partnerships or distribution opportunities, we would be pleased to hear from you.",
    emailLabel: "Email",
    addressLabel: "Address",
    followLabel: "Follow",
    whatsapp: "WhatsApp",
    formTitle: "Send an inquiry",
    tabGeneral: "General inquiry",
    tabWholesale: "Wholesale & distribution",
    name: "Full name",
    email: "Email address",
    company: "Company",
    country: "Country",
    type: "Inquiry type",
    types: ["Product information", "Agarwood Chips", "Agarwood Oil", "Agarwood Incense Sticks", "Agarwood Perfume", "Other"],
    volume: "Products of interest & expected volume",
    message: "Message",
    submit: "Send inquiry",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      message: "Please write a short message (at least 10 characters).",
      company: "Please enter your company name.",
    },
    successTitle: "Your inquiry has been received.",
    successText: "Thank you for contacting EcoOudh. Your message is with our team.",
    again: "Write another message",
    note: "Your details will be used to respond to your inquiry.",
  },
  legal: {
    privacyTitle: "Privacy Policy",
    termsTitle: "Terms & Conditions",
    updated: "Draft — to be reviewed before launch.",
    privacy: [
      { h: "Overview", p: "This policy explains how EcoOudh handles information when you visit this website or contact us." },
      { h: "Information you share", p: "We only receive personal information you choose to send us, such as your name, email address and message when you write to us." },
      { h: "How we use it", p: "We use this information solely to respond to your inquiry and, where relevant, to discuss products or partnerships." },
      { h: "Sharing", p: "We do not sell your personal information. We do not share it with third parties except where required by law." },
      { h: "Contact", p: "For any privacy question, write to info@ecoagri.in." },
    ],
    terms: [
      { h: "Use of this website", p: "This website presents the EcoOudh brand and products for information. It is not an online store." },
      { h: "Product information", p: "Descriptions are provided in good faith. Imagery may be illustrative. Specifications, availability and pricing are confirmed only in direct correspondence." },
      { h: "Intellectual property", p: "The EcoOudh name, logo and website content belong to EcoOudh and may not be reused without permission." },
      { h: "Contact", p: "Questions about these terms may be sent to info@ecoagri.in." },
    ],
  },
  notFound: { title: "Page not found", text: "The page you're looking for doesn't exist or has moved.", cta: "Return home" },
};

export type Dict = typeof en;

export const dictionaries: Record<Locale, Dict> = { en };
