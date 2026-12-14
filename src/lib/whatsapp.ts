export const WHATSAPP_ENQUIRY_MESSAGE =
  "Hello EcoOudh, I would like to know more about your oudh products. Please share the product details.";

export function getWhatsAppLink(number: string, message = WHATSAPP_ENQUIRY_MESSAGE) {
  const digits = number.replace(/\D/g, "");
  if (!/^\d{7,15}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
