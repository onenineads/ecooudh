import { describe, expect, it } from "vitest";
import { getWhatsAppLink, WHATSAPP_ENQUIRY_MESSAGE } from "@/lib/whatsapp";

describe("WhatsApp enquiry links", () => {
  it("normalizes the number and includes the shared preset message", () => {
    expect(getWhatsAppLink("+1 (212) 555-0123")).toBe(
      `https://wa.me/12125550123?text=${encodeURIComponent(WHATSAPP_ENQUIRY_MESSAGE)}`,
    );
  });

  it("does not create a link when the number is missing or invalid", () => {
    expect(getWhatsAppLink("")).toBeNull();
    expect(getWhatsAppLink("123456")).toBeNull();
  });
});