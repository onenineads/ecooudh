import { z } from "zod";
import { HOME_DEFAULTS, type SectionKey } from "./homepage-defaults";
import { galleryPhotosSchema } from "./gallery-content";
import { productVariantsSchema } from "./product-content";

export const sectionSchema = z.string().refine((key): key is SectionKey => Object.hasOwn(HOME_DEFAULTS, key));
export const saveSectionSchema = z.object({ section: sectionSchema, data: z.record(z.string().max(250000)), version: z.string().nullable() }).superRefine(({ section, data }, ctx) => {
  const fields = HOME_DEFAULTS[section as SectionKey];
  if (!fields) return;
  for (const [key, value] of Object.entries(data)) {
    if ((key === "chipVariants" && section === "product_chips") || (key === "collectionItems" && section.startsWith("product_"))) {
      try { productVariantsSchema.parse(JSON.parse(value)); } catch { ctx.addIssue({ code: "custom", message: "Check the agarwood types and their photo links." }); }
    } else if (key === "photos" && section === "page_gallery" && value) {
      try { galleryPhotosSchema.parse(JSON.parse(value)); } catch { ctx.addIssue({ code: "custom", message: "Check gallery photos and captions." }); }
    } else if (value.length > 6000) ctx.addIssue({ code: "custom", message: "Text must be under 6000 characters." });
    if (!Object.hasOwn(fields, key)) ctx.addIssue({ code: "custom", message: "Unknown field" });
    if (/image$/i.test(key) && value && !/^https:\/\//i.test(value)) ctx.addIssue({ code: "custom", message: "Photos must use an HTTPS URL" });
    if (section === "shared_contact" && ["Instagram", "Facebook", "LinkedIn", "YouTube", "X"].includes(key) && value) {
      try { if (new URL(value).protocol !== "https:") throw new Error(); } catch { ctx.addIssue({ code: "custom", message: "Social links must use HTTPS." }); }
    }
    if (section === "shared_contact" && key === "email" && !z.string().email().safeParse(value).success) ctx.addIssue({ code: "custom", message: "Enter a valid contact email." });
    if (section === "shared_contact" && key === "whatsapp" && value && !/^\d{7,15}$/.test(value)) ctx.addIssue({ code: "custom", message: "Use a WhatsApp number with country code, digits only." });
  }
    if (Object.keys(data).length !== Object.keys(fields).length) ctx.addIssue({ code: "custom", message: "Missing section fields" });
});