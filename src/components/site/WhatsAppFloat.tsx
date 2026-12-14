import type { ComponentProps } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { useSiteDetails } from "@/lib/use-site-details";

export function WhatsAppAction({
  message,
  label = "Shop on WhatsApp",
  variant = "gold",
  size = "xl",
  className,
}: {
  message?: string;
  label?: string;
  variant?: ComponentProps<typeof Button>["variant"];
  size?: ComponentProps<typeof Button>["size"];
  className?: string;
}) {
  const { whatsapp } = useSiteDetails();
  const href = getWhatsAppLink(whatsapp, message);
  if (!href) return null;

  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <MessageCircle className="size-4" aria-hidden="true" />
        {label}
      </a>
    </Button>
  );
}

export function WhatsAppFloat() {
  const { whatsapp } = useSiteDetails();
  const href = getWhatsAppLink(whatsapp);
  if (!href) return null;

  return (
    <div className="fixed bottom-4 left-4 z-40 md:bottom-6 md:left-6">
      <span
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping"
        style={{ animationDuration: "2.6s" }}
        aria-hidden="true"
      />
      <Button
        asChild
        variant="default"
        size="icon"
        className="relative size-12 rounded-full border-0 bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-[#1ebe5d]"
        title="Chat with EcoOudh on WhatsApp"
      >
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with EcoOudh on WhatsApp">
          <MessageCircle className="size-5" aria-hidden="true" />
        </a>
      </Button>
    </div>
  );
}