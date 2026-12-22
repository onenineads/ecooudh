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
import oilType9 from "@/assets/products/oil/type-9.jpg";
import oilType10 from "@/assets/products/oil/type-10.jpg";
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
      name: "Agarwood Chips · Type 01",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType1,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 02",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType2,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType3,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType4,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType5,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType6,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType7,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType8,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType9,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType10,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType11,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType12,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType13,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType14,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType15,
      price: "",
    },
    {
      name: "Agarwood Chips · Type 03",
      description: "Naturally resinous agarwood chips from Northeast India. Replace with variety details.",
      image: chipType16,
      price: "",
    },
  ],
  "agarwood-oil": [
    {
      name: "Agarwood Oil · Reserve 01",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: oilType1,
      price: "",
    },
    {
      name: "Agarwood Oil · Reserve 02",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: oilType2,
      price: "",
    },
    {
      name: "Agarwood Oil · Reserve 03",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: oilType3,
      price: "",
    },
    {
      name: "Agarwood Oil · Reserve 04",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: oilType4,
      price: "",
    },
    {
      name: "Agarwood Oil · Reserve 04",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: oilType5,
      price: "",
    },
    {
      name: "Agarwood Oil · Reserve 04",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: oilType6,
      price: "",
    },
    {
      name: "Agarwood Oil · Reserve 04",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: oilType7,
      price: "",
    },
    {
      name: "Agarwood Oil · Reserve 04",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: oilType8,
      price: "",
    },
    {
      name: "Agarwood Oil · Reserve 04",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: oilType9,
      price: "",
    },
    {
      name: "Agarwood Oil · Reserve 04",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: oilType10,
      price: "",
    },
  ],
  "agarwood-incense-sticks": [],
  "agarwood-perfume": [
    {
      name: "Jurra",
      description: "Blended in-house with different agarwood oils. Replace with variety details.",
      image: perfumeType1,
      price: "",
    },
    {
      name: "Mukhallat Blends · Edition 02",
      description: "Blended in-house with different agarwood oils. Replace with variety details.",
      image: perfumeType2,
      price: "",
    },
    {
      name: "Mukhallat Blends · Edition 03",
      description: "Blended in-house with different agarwood oils. Replace with variety details.",
      image: perfumeType3,
      price: "",
    },
    {
      name: "Mukhallat Blends · Edition 03",
      description: "Blended in-house with different agarwood oils. Replace with variety details.",
      image: perfumeType4,
      price: "",
    },
    {
      name: "Mukhallat Blends · Edition 03",
      description: "Blended in-house with different agarwood oils. Replace with variety details.",
      image: perfumeType6,
      price: "",
    },
    {
      name: "Mukhallat Blends · Edition 03",
      description: "Blended in-house with different agarwood oils. Replace with variety details.",
      image: perfumeType7,
      price: "",
    },
    {
      name: "Mukhallat Blends · Edition 03",
      description: "Blended in-house with different agarwood oils. Replace with variety details.",
      image: perfumeType8,
      price: "",
    },
    {
      name: "Mukhallat Blends · Edition 03",
      description: "Blended in-house with different agarwood oils. Replace with variety details.",
      image: perfumeType9,
      price: "",
    },
    {
      name: "Mukhallat Blends · Edition 03",
      description: "Blended in-house with different agarwood oils. Replace with variety details.",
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