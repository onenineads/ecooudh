import { CONTACT, type ProductSlug } from "@/i18n/content";
import { usePageContent } from "./use-page-content";

export const PRODUCT_SECTIONS = { "agarwood-chips": "product_chips", "agarwood-oil": "product_oil", "agarwood-incense-sticks": "product_incense", "agarwood-perfume": "product_perfume" } as const satisfies Record<ProductSlug, string>;
export const ARTICLE_SECTIONS = ["article_resin", "article_forests", "article_people"] as const;

export function useSiteDetails() {
  const content = usePageContent("shared_contact");
  return { email: content.email, addressEn: content.address, whatsapp: content.whatsapp, social: CONTACT.social.map(item => ({ ...item, href: (content as Record<string, string>)[item.name] || item.href })) };
}