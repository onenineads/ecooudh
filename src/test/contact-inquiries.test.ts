import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const inquiry = { name: "Visitor", email: "visitor@example.com", message: "Please send product information.", inquiry_type: "Product information" };
describe("Contact inquiries", () => {
  it("accepts a direct inquiry with a real email", () => expect(contactSchema.safeParse(inquiry).success).toBe(true));
  it("rejects invalid email and empty messages", () => {
    expect(contactSchema.safeParse({ ...inquiry, email: "not-email" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...inquiry, message: "" }).success).toBe(false);
  });
  it("requires a company for wholesale", () => expect(contactSchema.safeParse({ ...inquiry, inquiry_type: "Wholesale & distribution", company: "" }).success).toBe(false));
});