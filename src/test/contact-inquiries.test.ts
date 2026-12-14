import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";
import { saveSectionSchema } from "@/lib/homepage-validation";
import { HOME_DEFAULTS } from "@/lib/homepage-defaults";

const inquiry = { name: "Visitor", email: "visitor@example.com", message: "Please send product information.", inquiry_type: "Product information" };
describe("Contact inquiries", () => {
  it("accepts a direct inquiry with a real email", () => expect(contactSchema.safeParse(inquiry).success).toBe(true));
  it("rejects invalid email and empty messages", () => {
    expect(contactSchema.safeParse({ ...inquiry, email: "not-email" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...inquiry, message: "" }).success).toBe(false);
  });
  it("requires a company for wholesale", () => expect(contactSchema.safeParse({ ...inquiry, inquiry_type: "Wholesale & distribution", company: "" }).success).toBe(false));
  it("rejects unsafe gallery photos", () => expect(saveSectionSchema.safeParse({ section: "page_gallery", data: { ...HOME_DEFAULTS.page_gallery, photos: JSON.stringify([{ img: "javascript:alert(1)", caption: "Photo" }]) }, version: null }).success).toBe(false));
  it("keeps original bundled photos editable", () => expect(saveSectionSchema.safeParse({ section: "page_gallery", data: { ...HOME_DEFAULTS.page_gallery, photos: JSON.stringify([{ img: "/assets/forest.jpg", caption: "Forest" }]) }, version: null }).success).toBe(true));
});