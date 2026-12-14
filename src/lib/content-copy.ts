import { dictionaries, type Dict } from "@/i18n/content";

export function flattenCopy(value: unknown, prefix = "copy"): Record<string, string> {
  if (typeof value === "string") return { [prefix]: value };
  if (!value || typeof value !== "object") return {};
  return Object.fromEntries(Object.entries(value).flatMap(([key, child]) => Object.entries(flattenCopy(child, `${prefix}.${key}`))));
}

export const COPY_SECTIONS = {
  page_products: "productsPage", page_about: "about", page_vision: "vision", page_contact: "contact",
  shared_navigation: "nav", shared_footer: "footer", shared_inquiry: "inquiry", shared_common: "common",
  page_privacy: "legal", page_terms: "legal",
  product_chips: "products.agarwood-chips", product_oil: "products.agarwood-oil",
  product_incense: "products.agarwood-incense-sticks", product_perfume: "products.agarwood-perfume",
} as const;

export function copyDefaults(path: string) {
  let value: unknown = dictionaries.en;
  for (const key of path.split(".")) value = value && typeof value === "object" ? (value as Record<string, unknown>)[key] : undefined;
  return flattenCopy(value);
}

export function applyCopy(content?: Record<string, Record<string, string>>): Dict {
  const result = structuredClone(dictionaries.en);
  for (const [section, path] of Object.entries(COPY_SECTIONS)) {
    for (const [field, value] of Object.entries(content?.[section] ?? {})) {
      if (!field.startsWith("copy.") || !value.trim()) continue;
      const keys = [...path.split("."), ...field.slice(5).split(".")];
      let target: unknown = result;
      for (const key of keys.slice(0, -1)) target = target && typeof target === "object" ? (target as Record<string, unknown>)[key] : undefined;
      const key = keys.at(-1);
      if (key && target && typeof target === "object" && typeof (target as Record<string, unknown>)[key] === "string") (target as Record<string, unknown>)[key] = value;
    }
  }
  return result;
}