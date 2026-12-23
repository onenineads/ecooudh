import { z } from "zod";
import type { ProductSlug } from "@/i18n/content";
import chipType1 from "@/assets/products/chips/type-1.jpg";
import chipType2 from "@/assets/products/chips/type-2.jpg";
import chipType3 from "@/assets/products/chips/type-3.jpg";
import chipType4 from "@/assets/products/chips/type-4.jpg";
import chipType5 from "@/assets/products/chips/type-5.jpg";
import chipType6 from "@/assets/products/chips/type-6.jpg";
import chipType7 from "@/assets/products/chips/type-7.jpg";
import chipType8 from "@/assets/products/chips/type-8.jpg";
import chipType9 from "@/assets/products/chips/type-9.jpg";
import chipType10 from "@/assets/products/chips/type-10.jpg";
import chipType11 from "@/assets/products/chips/type-11.jpg";
import chipType12 from "@/assets/products/chips/type-12.jpg";
import chipType13 from "@/assets/products/chips/type-13.jpg";
import chipType14 from "@/assets/products/chips/type-14.jpg";
import chipType15 from "@/assets/products/chips/type-15.jpg";
import chipType16 from "@/assets/products/chips/type-16.jpg";
import oilType1 from "@/assets/products/oil/type-1.jpg";
import oilType2 from "@/assets/products/oil/type-2.jpg";
import oilType3 from "@/assets/products/oil/type-3.jpg";
import oilType4 from "@/assets/products/oil/type-4.jpg";
import oilType5 from "@/assets/products/oil/type-5.jpg";
import oilType6 from "@/assets/products/oil/type-6.jpg";
import oilType7 from "@/assets/products/oil/type-7.jpg";
import oilType8 from "@/assets/products/oil/type-8.jpg";
import perfumeType1 from "@/assets/products/perfume/type-1.jpg";
import perfumeType2 from "@/assets/products/perfume/type-2.jpg";
import perfumeType3 from "@/assets/products/perfume/type-3.jpg";
import perfumeType4 from "@/assets/products/perfume/type-4.jpg";
import perfumeType6 from "@/assets/products/perfume/type-6.jpg";
import perfumeType7 from "@/assets/products/perfume/type-7.jpg";
import perfumeType8 from "@/assets/products/perfume/type-8.jpg";
import perfumeType9 from "@/assets/products/perfume/type-9.jpg";
import perfumeType10 from "@/assets/products/perfume/type-10.jpg";

export const productVariantSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().max(1200),
  image: z
    .string()
    .max(6000)
    .refine(
      (value) => !value || (value.startsWith("/") && !value.startsWith("//")) || /^https:\/\//i.test(value),
      "Use a secure photo link.",
    ),
  price: z.string().max(80),
});

export const productVariantsSchema = z.array(productVariantSchema).max(24);

export type ProductVariant = z.infer<typeof productVariantSchema>;

/** Static collection varieties per product category (placeholder copy & photos until replaced). */
export const PRODUCT_COLLECTIONS: Record<ProductSlug, ProductVariant[]> = {
  "agarwood-chips": [
    {
      name: "A-JURRA-L",
      description: "Natural agarwood chips preserving the authentic character of Aquilaria wood. Traditionally warmed to release their distinctive woody aroma.",
      image: chipType1,
      price: "",
    },
    {
      name: "CH-JURRA",
      description: "Selected agarwood fragments in their natural form, offering a traditional way to experience the timeless aroma of oud.",
      image: chipType2,
      price: "",
    },
    {
      name: "CISSOR",
      description: "Natural Aquilaria wood chips valued for their traditional use and distinctive character. Gently warmed to release their natural aroma.",
      image: chipType3,
      price: "",
    },
    {
      name: "CUBS407G",
      description: "Naturally shaped agarwood pieces, traditionally burned to release their aromatic character and bring the warmth of oud into any space.",
      image: chipType4,
      price: "",
    },
    {
      name: "DUGGA",
      description: "Natural agarwood chips that preserve the traditional essence of oud, releasing their aroma gradually when warmed.",
      image: chipType5,
      price: "",
    },
    {
      name: "JURRA-SL",
      description: "Agarwood in its natural form, offering a traditional aromatic experience rooted in the heritage of oud burning.",
      image: chipType6,
      price: "",
    },
    {
      name: "JURRA A",
      description: "Natural fragments of Aquilaria wood, carefully presented in their original form for a traditional oud-burning experience.",
      image: chipType7,
      price: "",
    },
    {
      name: "JURRA SH",
      description: "Agarwood chips that reflect the heritage of traditional oud, releasing their natural woody aroma when gently heated.",
      image: chipType8,
      price: "",
    },
    {
      name: "KUDHI MURRI",
      description: "Natural agarwood pieces valued for their traditional character, offering a simple and authentic way to enjoy burning oud.",
      image: chipType9,
      price: "",
    },
    {
      name: "MURRI-A",
      description: "Traditional agarwood chips that preserve the natural character of Aquilaria wood, releasing their aroma when gently warmed.",
      image: chipType10,
      price: "",
    },
    {
      name: "MURRI-B",
      description: "Natural fragments of agarwood, bringing the timeless tradition of oud burning into homes and gatherings.",
      image: chipType11,
      price: "",
    },
    {
      name: "NASAJURRA.A",
      description: "Selected Aquilaria wood fragments in their natural state, traditionally warmed to reveal their distinctive aromatic character.",
      image: chipType12,
      price: "",
    },
    {
      name: "SUIA",
      description: "Natural agarwood chips offering a traditional oud experience, with their aroma gradually unfolding when warmed.",
      image: chipType13,
      price: "",
    },
    {
      name: "SULLA-A",
      description: "Agarwood in its natural wooden form, traditionally burned to release its distinctive aroma and warm woody character.",
      image: chipType14,
      price: "",
    },
    {
      name: "SULLA-B",
      description: "Natural Aquilaria wood chips that preserve the essence of traditional oud, creating an authentic burning experience.",
      image: chipType15,
      price: "",
    },
    {
      name: "TIPRAJURRA",
      description: "Traditional agarwood chips, valued for their natural character and heritage. Gently warmed to release their aromatic presence.",
      image: chipType16,
      price: "",
    },
  ],
  "agarwood-oil": [
    {
      name: "MK Oudh Asal",
      description: "Carefully distilled from resinous agarwood, offering a rich, authentic aroma with deep woody character.",
      image: oilType1,
      price: "",
    },
    {
      name: "MK Zafran",
      description: "Traditionally distilled agarwood oil with a distinctive aromatic character and a warm, luxurious depth.",
      image: oilType2,
      price: "",
    },
    {
      name: "Eco Kewda",
      description: "A carefully distilled agarwood oil, capturing the natural richness of the wood with an elegant aromatic profile.",
      image: oilType3,
      price: "",
    },
    {
      name: "Eco Mitti",
      description: "Traditionally distilled agarwood oil with an earthy character, reflecting the natural warmth and depth of agarwood.",
      image: oilType4,
      price: "",
    },
    {
      name: "Eco Ruh Khus",
      description: "A refined agarwood oil, carefully distilled to preserve the wood's deep, natural and complex aromatic character.",
      image: oilType5,
      price: "",
    },
    {
      name: "Eco Shamama",
      description: "A rich agarwood oil, slowly distilled to reveal its deep, warm and distinctive aromatic character.",
      image: oilType6,
      price: "",
    },
    {
      name: "MK Gulabi",
      description: "Carefully distilled agarwood oil with a refined aromatic character, offering a smooth and elegant fragrance experience.",
      image: oilType7,
      price: "",
    },
    {
      name: "MK Oudh Usthad",
      description: "Traditionally distilled agarwood oil, preserving the rich depth and complexity of resinous wood.",
      image: oilType8,
      price: "",
    },
  ],
  "agarwood-incense-sticks": [],
  "agarwood-perfume": [
    {
      name: "Eco Gulabi",
      description: "Blended with delicate rose notes and rich agarwood oils, creating a floral, elegant, and captivating fragrance.",
      image: perfumeType1,
      price: "",
    },
    {
      name: "Eco Shamama",
      description: "Blended in-house with rich agarwood oils, offering a warm and traditional aromatic experience.",
      image: perfumeType2,
      price: "",
    },
    {
      name: "Eco Mitti",
      description: "Inspired by the earthy aroma of rain-soaked soil, blended with rich agarwood oils for a naturally warm and refreshing fragrance..",
      image: perfumeType3,
      price: "",
    },
    {
      name: "Eco Kewda",
      description: "Blended with delicate kewda floral notes and rich agarwood oils, creating a fresh and elegant aromatic experience.",
      image: perfumeType4,
      price: "",
    },
    {
      name: "MK Gulabi",
      description: "Blended with rich floral notes and aromatic agarwood oils, offering a soft, elegant, and captivating fragrance.",
      image: perfumeType6,
      price: "",
    },
    {
      name: "MK Oudh Ustad",
      description: "Blended in-house with rich agarwood oils, offering a deep, warm, and distinctive aromatic experience.",
      image: perfumeType7,
      price: "",
    },
    {
      name: "MK Zafran",
      description: "Blended with aromatic saffron notes and rich agarwood oils, creating a warm and luxurious fragrance.",
      image: perfumeType8,
      price: "",
    },
    {
      name: "MK Oudh Asal",
      description: "Blended in-house with premium agarwood oils, delivering a rich, authentic, and sophisticated aroma.",
      image: perfumeType9,
      price: "",
    },
    {
      name: "Eco Ruh Khus",
      description: "Blended with refreshing khus notes and rich agarwood oils, offering an earthy, cool, and refreshing aromatic experience.",
      image: perfumeType10,
      price: "",
    },
  ],
};

export function parseProductVariants(value: string): ProductVariant[] {
  try {
    const parsed: unknown = JSON.parse(value);
    const result = productVariantsSchema.safeParse(parsed);
    return result.success ? result.data : [];
  } catch {
    return [];
  }
}