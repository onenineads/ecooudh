import hero from "@/assets/home/hero.jpg";
import chips from "@/assets/home/chips-1.jpg";
import oil from "@/assets/home/oil-1.jpg";
import incense from "@/assets/home/incense-1.jpg";
import perfume from "@/assets/home/perfume-1.jpg";
import ourStory from "@/assets/home/ourstory.jpg";
import homeSustainability from "@/assets/home/home-sustainability.jpg";
import gallery1 from "@/assets/home/gallery-1.jpg";
import gallery2 from "@/assets/home/gallery-2.jpg";
import gallery3 from "@/assets/home/gallery-3.jpg";
import gallery4 from "@/assets/home/gallery-4.jpg";
import gallery5 from "@/assets/home/gallery-5.jpg";
import aboutHero from "@/assets/our-story/hero.jpg";
import aboutRare from "@/assets/our-story/rare.jpg";
import aboutPeopleMising from "@/assets/our-story/people-mising.jpg";
import aboutPeopleNaga from "@/assets/our-story/people-naga.jpg";
import aboutPeopleReang from "@/assets/our-story/people-reang.jpg";
import aboutImpact from "@/assets/our-story/impact.jpg";
import aboutStep1 from "@/assets/our-story/step-1.jpg";
import aboutStep2 from "@/assets/our-story/step-2.jpg";
import aboutStep3 from "@/assets/our-story/step-3.jpg";
import aboutStep4 from "@/assets/our-story/step-4.jpg";
import sustainabilityHero from "@/assets/sustainability/hero.jpg";
import sustainabilityStage1 from "@/assets/sustainability/stage-1.jpg";
import sustainabilityStage2 from "@/assets/sustainability/stage-2.jpg";
import sustainabilityStage3 from "@/assets/sustainability/stage-3.jpg";
import sustainabilityStage4 from "@/assets/sustainability/stage-4.jpg";
import sustainabilityCard1 from "@/assets/sustainability/card-1.jpg";
import sustainabilityCard2 from "@/assets/sustainability/card-2.jpg";
import sustainabilityCard3 from "@/assets/sustainability/card-3.jpg";
import peopleHero from "@/assets/our-people/hero.jpg";
import peoplePerson1 from "@/assets/our-people/person-1.jpg";
import peoplePerson2 from "@/assets/our-people/person-2.jpg";
import peoplePerson3 from "@/assets/our-people/person-3.jpg";
import peopleStrip1 from "@/assets/our-people/strip-1.jpg";
import peopleStrip2 from "@/assets/our-people/strip-2.jpg";
import peopleStrip3 from "@/assets/our-people/strip-3.jpg";
import visionHero from "@/assets/vision/hero.jpg";
import visionBody from "@/assets/vision/body.jpg";
import contactHero from "@/assets/contact/hero.jpg";
import galleryPage1 from "@/assets/gallery/gallery-1.jpg";
import galleryPage2 from "@/assets/gallery/gallery-2.jpg";
import galleryPage3 from "@/assets/gallery/gallery-3.jpg";
import galleryPage4 from "@/assets/gallery/gallery-4.jpg";
import galleryPage5 from "@/assets/gallery/gallery-5.jpg";
import galleryPage6 from "@/assets/gallery/gallery-6.jpg";
import galleryPage7 from "@/assets/gallery/gallery-7.jpg";
import galleryPage8 from "@/assets/gallery/gallery-8.jpg";
import productsHero from "@/assets/products/hero.jpg";
import chipsGallery1 from "@/assets/products/chips/gallery-1.jpg";
import chipsGallery2 from "@/assets/products/chips/gallery-2.jpg";
import chipsGallery3 from "@/assets/products/chips/gallery-3.jpg";
import chipsGallery4 from "@/assets/products/chips/gallery-4.jpg";
import oilGallery1 from "@/assets/products/oil/gallery-1.jpg";
import oilGallery2 from "@/assets/products/oil/gallery-2.jpg";
import oilGallery3 from "@/assets/products/oil/gallery-3.jpg";
import oilGallery4 from "@/assets/products/oil/gallery-4.jpg";
import incenseGallery1 from "@/assets/products/incense/gallery-1.jpg";
import incenseGallery2 from "@/assets/products/incense/gallery-2.jpg";
import incenseGallery3 from "@/assets/products/incense/gallery-3.jpg";
import incenseGallery4 from "@/assets/products/incense/gallery-4.jpg";
import perfumeGallery1 from "@/assets/products/perfume/gallery-1.jpg";
import perfumeGallery2 from "@/assets/products/perfume/gallery-2.jpg";
import perfumeGallery3 from "@/assets/products/perfume/perfume-3.jpg";
import perfumeGallery4 from "@/assets/products/perfume/gallery-4.jpg";
export const logoUrl = "/ecooudh-logo.png";
import type { ProductSlug } from "@/i18n/content";
export const images = {
  hero,
  chips,
  oil,
  incense,
  perfume,
  ourStory,
  homeSustainability,
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  // Fallbacks for secondary pages until dedicated page images are added
  landscape: ourStory,
  hands: homeSustainability,
  smoke: gallery5,
};
export const ourStoryImages = {
  hero: aboutHero,
  rare: aboutRare,
  peopleMising: aboutPeopleMising,
  peopleNaga: aboutPeopleNaga,
  peopleReang: aboutPeopleReang,
  impact: aboutImpact,
  step1: aboutStep1,
  step2: aboutStep2,
  step3: aboutStep3,
  step4: aboutStep4,
};
export const sustainabilityImages = {
  hero: sustainabilityHero,
  stage1: sustainabilityStage1,
  stage2: sustainabilityStage2,
  stage3: sustainabilityStage3,
  stage4: sustainabilityStage4,
  card1: sustainabilityCard1,
  card2: sustainabilityCard2,
  card3: sustainabilityCard3,
};
export const ourPeopleImages = {
  hero: peopleHero,
  person1: peoplePerson1,
  person2: peoplePerson2,
  person3: peoplePerson3,
  strip1: peopleStrip1,
  strip2: peopleStrip2,
  strip3: peopleStrip3,
};
export const visionImages = {
  hero: visionHero,
  body: visionBody,
};
export const contactImages = {
  hero: contactHero,
};
export const galleryPageImages = {
  photo1: galleryPage1,
  photo2: galleryPage2,
  photo3: galleryPage3,
  photo4: galleryPage4,
  photo5: galleryPage5,
  photo6: galleryPage6,
  photo7: galleryPage7,
  photo8: galleryPage8,
};
export const productsHeroImage = productsHero;
export const productGalleries: Record<ProductSlug, [string, string, string, string]> = {
  "agarwood-chips": [chipsGallery1, chipsGallery2, chipsGallery3, chipsGallery4],
  "agarwood-oil": [oilGallery1, oilGallery2, oilGallery3, oilGallery4],
  "agarwood-incense-sticks": [incenseGallery1, incenseGallery2, incenseGallery3, incenseGallery4],
  "agarwood-perfume": [perfumeGallery1, perfumeGallery2, perfumeGallery3, perfumeGallery4],
};
export const productImages: Record<ProductSlug, string> = {
  "agarwood-chips": chips,
  "agarwood-oil": oil,
  "agarwood-incense-sticks": incense,
  "agarwood-perfume": perfume,
};
