import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl("Olá, gostaria de mais informações sobre o seguro cirúrgico.")}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,40%)] text-white rounded-full px-5 py-3 shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2 font-medium text-sm"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      Fale conosco
    </a>
  );
}
