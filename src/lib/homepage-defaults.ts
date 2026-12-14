import { copyDefaults } from "./content-copy";
import { CONTACT } from "@/i18n/content";

const articleDefaults = () => ({ title: "", tag: "", excerpt: "", image: "", body: "" });

export const HOME_DEFAULTS = {
  "hero": {
    "text1": "From the forests of Northeast India",
    "text2": "The True Essence of Oudh",
    "text3": "Naturally formed agarwood, grown with patience and crafted with heritage by the communities who know it best.",
    "text4": "Explore Our Oudh",
    "image": "",
    "imageDescription": "Natural agarwood with rising smoke"
  },
  "welcome": {
    "text1": "Welcome to EcoOudh",
    "text2": "ECOOUDH",
    "text3": "The True Oudh",
    "text4": "At EcoOudh, we celebrate the timeless beauty of original, naturally formed oudh. Rooted in tradition and guided by responsible stewardship, we bring the world authentic agarwood products sourced directly from the forests and communities of Northeast India."
  },
  "promise": {
    "text1": "Our Promise",
    "text2": "Pure. Natural. Authentic.",
    "text3": "Wild Harvest",
    "text4": "Respectfully gathered agarwood, selected only when nature has done its work.",
    "text5": "Sustainable Cultivation",
    "text6": "Community plantations that protect native forests and restore the land.",
    "text7": "Heritage Distillation",
    "text8": "Traditional slow distillation that honours generations of craft."
  },
  "products": {
    "text1": "Our Products",
    "text2": "The EcoOudh Collection",
    "text3": "View the collection",
    "item1Name": "",
    "item1Description": "",
    "item1Image": "",
    "item2Name": "",
    "item2Description": "",
    "item2Image": "",
    "item3Name": "",
    "item3Description": "",
    "item3Image": "",
    "item4Name": "",
    "item4Description": "",
    "item4Image": ""
  },
  "story": {
    "text1": "Our Story",
    "text2": "Rooted in Northeast India",
    "text3": "Our journey begins in Assam, one of the world's richest biodiversity regions, where agarwood has grown alongside people for centuries.",
    "text4": "We work in deep partnership with indigenous communities, sharing value fairly and protecting the knowledge they have carried for generations.",
    "text5": "Read our story",
    "image": "",
    "imageDescription": "Misty forested hills of Northeast India"
  },
  "craft": {
    "text1": "From Nature to Craft",
    "text2": "A Patient Journey",
    "text3": "Cultivation",
    "text4": "Agarwood trees are nurtured in community agroforests.",
    "text5": "Harvest",
    "text6": "Resin-rich wood is selected and harvested with care.",
    "text7": "Processing",
    "text8": "Chips are graded and oil is slowly distilled.",
    "text9": "Markets",
    "text10": "Authentic oudh reaches connoisseurs worldwide."
  },
  "impact": {
    "text1": "Our Impact",
    "text2": "Value That Stays Local",
    "text3": "Economic",
    "text4": "Fair income and livelihoods for growers and rural families.",
    "text5": "Ecological",
    "text6": "Agroforestry that protects soil, water and native species.",
    "text7": "Cultural",
    "text8": "Preserving the traditions and knowledge of agarwood craft."
  },
  "sustainability": {
    "text1": "Sustainability",
    "text2": "Grown to Give Back",
    "text3": "Our commitments",
    "text4": "Community-led agroforestry across Assam",
    "text5": "Replanting initiatives for every harvest",
    "text6": "A lasting pledge to forest conservation",
    "image": "",
    "imageDescription": "Artisan hands holding natural agarwood"
  },
  "journal": {
    "text1": "Journal",
    "text2": "Stories of Oudh",
    "text3": "Read the Journal",
    "item1Title": "The Slow Making of Agarwood Resin",
    "item1Tag": "Craft",
    "item1Text": "Why the finest oudh takes years \u2014 and why we never rush nature.",
    "item1Image": "",
    "item2Title": "Living Forests of Assam",
    "item2Tag": "Origins",
    "item2Text": "Inside the biodiversity that shapes the character of our agarwood.",
    "item2Image": "",
    "item3Title": "Hands Behind Every Drop",
    "item3Tag": "Community",
    "item3Text": "Meet the growers and artisans who carry generations of knowledge.",
    "item3Image": ""
  },
  "gallery": {
    "text1": "Gallery",
    "text2": "Forest to Flacon",
    "text3": "View Gallery",
    "item1Alt": "Forests of Northeast India",
    "item1Image": "",
    "item2Alt": "Resin-rich agarwood",
    "item2Image": "",
    "item3Alt": "Distilled oudh oil",
    "item3Image": "",
    "item4Alt": "Artisan hands",
    "item4Image": "",
    "item5Alt": "Oud smoke",
    "item5Image": ""
  },
  "contact": {
    "text1": "Let's Create Something Rare",
    "text2": "For enquiries, bespoke orders, partnerships and wholesale distribution, our team is ready to help.",
    "text3": "Make an Enquiry",
    "text4": "Wholesale & Partnerships"
  },
  "page_products": { ...copyDefaults("productsPage"), "heroLabel": "Our Oudh", "heroTitle": "The Collection.", "heroText": "Four expressions of one rare material — each shaped by the slow, natural formation of agarwood.", "heroImage": "" },
  "page_about": { ...copyDefaults("about"), "heroLabel": "Our Story", "heroTitle": "A house devoted to true oudh.", "heroText": "Preserving the authenticity of natural oudh while creating meaningful opportunity for the communities of Northeast India.", "heroImage": "", rareLabel: "Agarwood", rareImage: "", regionHeading: "A tapestry of culture and ecology.", peopleLabel: "Our People", people1Title: "Cultural and ecological identity of the Mising people", people1Text: "The Mising are one of Assam's most significant indigenous communities, with a history and culture closely linked to the floodplains of the Brahmaputra. Their stilt-house architecture, weaving traditions and ancestral knowledge of the local ecosystem shape everything they do.", people1Image: "", people2Title: "Naga tribes: heritage, craft and community resilience", people2Text: "The Naga tribes are renowned for craftsmanship, festivals and strong community governance. Their identity is rooted in forest stewardship, and our work helps strengthen tribe-based enterprises so communities can earn dignified incomes while living in balance with nature.", people2Image: "", people3Title: "Strengthening livelihoods for Tripura's Reang communities", people3Text: "Among Tripura's oldest tribes, the Reang (Bru) community is known for bamboo craft, music and rich cultural expression. Through training and support for agarwood-based micro-enterprises, we help Reang households gain reliable income while reinforcing their cultural identity.", people3Image: "", impactLabel: "Our Impact", impactTitle: "From forest wisdom to economic prosperity.", impactImage: "", step1Title: "Cultivate sustainably", step1Text: "Planting and nurturing agarwood trees with traditional and eco-friendly methods.", step1Image: "", step2Title: "Learn and harvest", step2Text: "Acquiring skills for sustainable harvesting and natural resin formation.", step2Image: "", step3Title: "Hand-craft products", step3Text: "Processing raw materials into high-value, artisanal products through skilled craftsmanship.", step3Image: "", step4Title: "Earn stable income", step4Text: "Gaining access to fair markets and building a secure financial future.", step4Image: "" },
  "page_sustainability": {
    "heroLabel": "Sustainability & Traceability",
    "heroTitle": "Every tree planted uplifts a family and restores a forest.",
    "heroText": "A community-centred agroforestry model, designed for lasting impact on people and land.",
    "heroImage": "",
    "modelLabel": "Our Model",
    "modelTitle": "A community-centric agroforestry model ensures sustainable impact",
    "stage1Title": "Community Smallholdings", "stage1Text": "Families cultivate Agar trees on their own land alongside existing crops.", "stage1Image": "",
    "stage2Title": "Technical Support", "stage2Text": "Saplings and training in sustainable cultivation and harvesting techniques.", "stage2Image": "",
    "stage3Title": "Cooperative Processing", "stage3Text": "Community-owned primary processing and oil distillation keeps value local.", "stage3Image": "",
    "stage4Title": "Direct Market Access", "stage4Text": "Ethical buyers and transparent, fair pricing for every household.", "stage4Image": "",
    "impactLabel": "Our Impact",
    "impactTitle": "What every tree makes possible",
    "card1Title": "Economic Empowerment", "card1Points": "Steady, year-round income for tribal families.\nWomen-led cooperatives managing processing units.\nYouth trained in agri-based entrepreneurship.", "card1Image": "",
    "card2Title": "Conservation & Reforestation", "card2Points": "Tribal communities become custodians of living forests.\nReplanting ensures long-term ecological resilience.\nLandscape-level regeneration in flood-prone regions.", "card2Image": "",
    "card3Title": "Cultural Preservation", "card3Points": "Natural resource-based livelihoods reduce youth migration.\nTraditions, crafts, and community life remain intact.", "card3Image": "",
    "traceTitle": "Traceability",
    "traceText": "We aim to keep a clear line from the tree to the finished product. For documentation relating to a specific product or order, please contact us directly.",
    "traceButton": "Request Information"
  },
  "page_people": {
    "heroLabel": "Our People",
    "heroTitle": "The communities behind every drop of oudh.",
    "heroText": "We partner with the Mising, Naga and Reang communities of Northeast India.",
    "heroImage": "",
    "introTitle": "Led by community values",
    "introText": "Sustainable development must be led by community values, and should enhance — not diminish — the identity of the people we work alongside.",
    "person1Title": "Cultural and ecological identity of the Mising people", "person1Text": "The Mising are one of Assam's most significant indigenous communities, with a history and culture closely linked to the floodplains of the Brahmaputra. Their weaving traditions and ancestral knowledge of the local ecosystem shape everything they do.", "person1Image": "",
    "person2Title": "Naga tribes: heritage, craft and community resilience", "person2Text": "The Naga tribes are renowned for craftsmanship, festivals and strong community governance. Their identity is rooted in forest stewardship, and our work helps tribe-based enterprises earn dignified incomes.", "person2Image": "",
    "person3Title": "Strengthening livelihoods for Tripura's Reang communities", "person3Text": "Among Tripura's oldest tribes, the Reang (Bru) community is known for bamboo craft, music and rich cultural expression. Training and support for agarwood micro-enterprises brings reliable income.", "person3Image": "",
    "stripImage1": "", "stripImage2": "", "stripImage3": ""
  },
  "page_vision": { ...copyDefaults("vision"), "heroLabel": "Vision", "heroTitle": "A global reference for authentic natural agarwood.", "heroImage": "", bodyImage: "" },
  "page_contact": { ...copyDefaults("contact"), "heroLabel": "Contact", "heroTitle": "Begin a conversation.", "heroText": "For product inquiries, partnerships or distribution opportunities, we would be pleased to hear from you.", "heroImage": "" },
  "page_gallery": { "label": "Gallery", "title": "Forest to Flacon", "photos": "" },
  "page_sdg": {
    "label": "Our commitments", "title": "Sustainable Development Goals", "intro": "People, forests and a shared future.", "image": "",
    "sectionTitle": "Our work in the context of global goals",
    "goal1Title": "No Poverty", "goal1Text": "Supporting renewable livelihoods for families through community-led agarwood cultivation.",
    "goal5Title": "Gender Equality", "goal5Text": "Creating opportunities for women in processing and community enterprises.",
    "goal8Title": "Decent Work & Economic Growth", "goal8Text": "Building dignified, agriculture-based opportunities for young people.",
    "goal13Title": "Climate Action", "goal13Text": "Encouraging agroforestry and long-term stewardship of the land.",
    "goal15Title": "Life on Land", "goal15Text": "Supporting communities as custodians of living, biodiverse forests."
  },
  page_journal: { label: "Journal", title: "Stories of Oudh" },
  article_resin: articleDefaults(), article_forests: articleDefaults(), article_people: articleDefaults(),
  product_chips: { ...copyDefaults("products.agarwood-chips"), image: "", secondaryImage: "", galleryImage3: "", galleryImage4: "", price: "", chipVariants: "[]" },
  product_oil: { ...copyDefaults("products.agarwood-oil"), image: "", secondaryImage: "", galleryImage3: "", galleryImage4: "", price: "", collectionItems: "[]" },
  product_incense: { ...copyDefaults("products.agarwood-incense-sticks"), image: "", secondaryImage: "", galleryImage3: "", galleryImage4: "", price: "", collectionItems: "[]" },
  product_perfume: { ...copyDefaults("products.agarwood-perfume"), image: "", secondaryImage: "", galleryImage3: "", galleryImage4: "", price: "", collectionItems: "[]" },
  page_privacy: Object.fromEntries(Object.entries(copyDefaults("legal")).filter(([key]) => /copy\.(privacy|updated)/.test(key))),
  page_terms: Object.fromEntries(Object.entries(copyDefaults("legal")).filter(([key]) => /copy\.(terms|updated)/.test(key))),
  shared_navigation: { ...copyDefaults("nav"), logoImage: "" },
  shared_footer: { ...copyDefaults("footer"), logoImage: "", certification: "Eco Agri Impex (India) Pvt. Ltd. · GSTIN 29AADCE0956F2ZN", sdgLink: "Sustainable Development Goals", galleryLink: "Gallery" },
  shared_inquiry: copyDefaults("inquiry"), shared_common: copyDefaults("common"),
  shared_contact: { email: CONTACT.email, address: CONTACT.addressEn, whatsapp: CONTACT.whatsapp, ...Object.fromEntries(CONTACT.social.map(s => [s.name, s.href])) }

};
export type HomepageContent = { [S in keyof typeof HOME_DEFAULTS]: { [F in keyof typeof HOME_DEFAULTS[S]]: string } & Record<string, string> };
export type SectionKey = keyof typeof HOME_DEFAULTS;
