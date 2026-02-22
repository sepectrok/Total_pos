import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/constants";
import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import heroImage from "@/assets/hero-doctors.jpg";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-secondary/30">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container-narrow mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-primary-foreground">
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <ShieldCheck className="h-4 w-4" />
              Proteção completa pós-cirurgia
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Proteção financeira para sua cirurgia com{" "}
              <span className="text-accent">segurança e tranquilidade</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed max-w-lg">
              Simule agora e descubra quanto custa proteger seu procedimento contra complicações inesperadas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 text-base font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
                <Link to="/simulacao">
                  Simular Agora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 rounded-full px-8 text-base font-semibold">
                <a href={buildWhatsAppUrl("Olá, gostaria de saber mais sobre a proteção cirúrgica da Total Pós.")} target="_blank" rel="noopener noreferrer" className="text-primary">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Falar no WhatsApp
                </a>
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-primary-foreground/60">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                100% Online
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                Sem burocracia
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                Resultado imediato
              </div>
            </div>
          </div>

          {/* Hero visual with real image */}
          <div className="hidden lg:flex justify-center">
            <div className="relative">
              <div className="w-[420px] h-[320px] bg-gradient-to-br from-secondary/40 to-accent/40 rounded-3xl rotate-3 absolute -inset-3" />
              <img
                src={heroImage}
                alt="Equipe médica em centro cirúrgico moderno"
                className="relative w-[420px] h-[320px] object-cover rounded-3xl shadow-2xl" />

              <div className="absolute -bottom-4 -right-4 bg-background text-foreground rounded-2xl p-4 shadow-xl">
                <p className="text-sm font-semibold">✓ Proteção aprovada</p>
                <p className="text-xs text-muted-foreground">em menos de 5 minutos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}