import { Button } from "@/components/ui/button";
import { ShieldCheck, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section className="section-padding bg-gradient-to-r from-primary to-secondary/80">
      <div className="container-narrow mx-auto text-center">
        <ShieldCheck className="h-12 w-12 text-accent mx-auto mb-6" />
        <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Proteja sua cirurgia agora
        </h2>
        <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto mb-8">
          Não deixe complicações inesperadas comprometerem seu planejamento. Fale com a nossa equipe e garanta sua tranquilidade.
        </p>
        <Button asChild size="lg" className="bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,40%)] text-white rounded-full px-10 text-base font-semibold shadow-lg">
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
