import { z } from "zod";
import type { ProductSlug } from "@/i18n/content";
import { productGalleries } from "./images";
import chipType1 from "@/assets/products/chips/type-1.jpg";
import chipType2 from "@/assets/products/chips/type-2.jpg";
import chipType3 from "@/assets/products/chips/type-3.jpg";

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
  ],
  "agarwood-oil": [
    {
      name: "Agarwood Oil · Reserve 01",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: productGalleries["agarwood-oil"][0],
      price: "",
    },
    {
      name: "Agarwood Oil · Reserve 02",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: productGalleries["agarwood-oil"][1],
      price: "",
    },
    {
      name: "Agarwood Oil · Reserve 03",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: productGalleries["agarwood-oil"][2],
      price: "",
    },
    {
      name: "Agarwood Oil · Reserve 04",
      description: "Slow-distilled pure agarwood oil. Replace with variety details.",
      image: productGalleries["agarwood-oil"][3],
      price: "",
    },
  ],
  "agarwood-incense-sticks": [],
  "agarwood-perfume": [
    {
      name: "Jurra",
      description: "Blended in-house with different agarwood oils. Replace with variety details.",
      image: productGalleries["agarwood-perfume"][0],
      price: "",
    },
    {
      name: "Mukhallat Blends · Edition 02",
      description: "Blended in-house with different agarwood oils. Replace with variety details.",
      image: productGalleries["agarwood-perfume"][1],
      price: "",
    },
    {
      name: "Mukhallat Blends · Edition 03",
      description: "Blended in-house with different agarwood oils. Replace with variety details.",
      image: productGalleries["agarwood-perfume"][2],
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