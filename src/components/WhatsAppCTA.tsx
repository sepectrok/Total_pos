import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function WhatsAppCTA() {
  return (
    <section className="section-padding bg-gradient-to-r from-primary to-secondary/80">
      <div className="container-narrow mx-auto text-center">
        <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">
          Fale com a nossa equipe
        </h2>
        <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
          Tire suas dúvidas e contrate a proteção ideal para a sua cirurgia.
        </p>
        <Button asChild size="lg" className="bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,40%)] text-white rounded-full px-10 font-semibold">
          <a
            href={buildWhatsAppUrl("Olá, gostaria de mais informações sobre a proteção cirúrgica.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Falar no WhatsApp
          </a>
        </Button>
      </div>
    </section>
  );
}
