import { Phone } from "lucide-react";

// Floating call button. Switch back to a WhatsApp link (https://wa.me/34930414220)
// once WhatsApp Business is active on this number.
export function WhatsAppButton() {
  return (
    <a
      href="tel:+34930414220"
      aria-label="Llamar a Termosol Iberia: +34 930 414 220"
      className="fixed right-5 bottom-32 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg transition-transform hover:scale-105 sm:bottom-5"
    >
      <Phone className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
