import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { ShieldCheck, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/constants";
import logo from "@/assets/logo-total-pos.jpg";
import surgeryBlurred from "@/assets/surgery-blurred.jpg";

const specialties = [
  { name: "Cirurgia Plástica", slug: "plastica" },
  { name: "Cirurgia Ginecológica", slug: "ginecologica" },
  { name: "Cirurgia Ortopédica", slug: "ortopedica" },
  { name: "Cirurgia Urológica", slug: "urologica" },
  { name: "Cirurgia Oftalmológica", slug: "oftalmologica" },
  { name: "Cirurgia Geral", slug: "geral" },
  { name: "Cirurgia Vascular", slug: "vascular" },
  { name: "Cirurgia Otorrinolaringológica", slug: "otorrinolaringologica" },
];

export default function QuemSomos() {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary to-secondary/30">
        <div className="container-narrow mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Quem é a Total Pós
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Proteção financeira especializada para cirurgias eletivas.
          </p>
        </div>
      </section>

      {/* About content */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">Proteção em Cirurgias</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A Total Pós nasceu com o propósito de oferecer proteção financeira para cirurgias de diversas especialidades. Desde o início, nosso público principal foram os médicos — profissionais que se sentiam mais confiantes operando sabendo que seus pacientes contavam com a proteção Total Pós em clínicas e hospitais.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Sabemos o quanto é delicado lidar com complicações pós-operatórias. Um paciente pode não ter reserva financeira para cobrir internações prolongadas e custos médicos inesperados — despesas que, muitas vezes, ultrapassam o valor da própria cirurgia.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Por isso, criamos uma solução que garante segurança financeira para que o paciente foque no que realmente importa: a sua recuperação.
              </p>
            </div>
            <div className="flex justify-center">
              <img src={logo} alt="Total Pós" className="w-64 h-64 rounded-2xl object-cover shadow-lg" />
            </div>
          </div>

          {/* Highlight statement */}
          <div className="bg-secondary/10 rounded-2xl p-10 text-center mb-16 border border-secondary/20">
            <p className="font-display text-2xl md:text-3xl font-bold text-secondary leading-snug max-w-3xl mx-auto">
              "Isso é mais que proteção financeira. É a tranquilidade que se transforma em qualidade de vida: antes, durante e depois da cirurgia."
            </p>
          </div>
        </div>
      </section>

      {/* Specialties banner with blurred surgery background */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <img src={surgeryBlurred} alt="" className="w-full h-full object-cover blur-[2px]" />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <div className="relative container-narrow mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <ShieldCheck className="h-8 w-8 text-accent" />
            <h2 className="font-display text-3xl font-bold text-primary-foreground">
              Especialidades Protegidas
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {specialties.map((spec) => (
              <Link
                key={spec.slug}
                to={`/especialidades/${spec.slug}`}
                className="bg-primary-foreground/15 backdrop-blur-sm text-primary-foreground border border-primary-foreground/20 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary-foreground/25 transition-colors"
              >
                {spec.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Two-column info + SulAmérica */}
      <section className="section-padding bg-muted/50">
        <div className="container-narrow mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left box - Cirurgia Segura info */}
            <div className="bg-background rounded-2xl p-8 border border-border/50 shadow-sm">
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Cobertura Cirurgia Segura</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A assistência do Cirurgia Segura abrange todas as despesas médicas necessárias e emergenciais para o atendimento, recuperação e restabelecimento do paciente submetido ao procedimento cirúrgico — incluindo eventuais novos procedimentos e cuidados hospitalares que sejam consequência direta da cirurgia protegida.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                O Cirurgia Segura fortalece a relação entre instituições de saúde, médicos e seus pacientes, oferecendo uma camada extra de segurança financeira.
              </p>
              <p className="text-foreground font-semibold">
                Proteção financeira de até R$ 150.000,00 para reembolso e pagamento de despesas médico-hospitalares decorrentes de intercorrências cirúrgicas.
              </p>
            </div>

            {/* Right box - SulAmérica placeholder */}
            <div className="bg-background rounded-2xl p-8 border border-border/50 shadow-sm flex items-center justify-center">
              <p className="text-muted-foreground text-lg font-medium">Espaço para SulAmérica</p>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="section-padding bg-gradient-to-r from-primary to-secondary/80">
        <div className="container-narrow mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">
            Fale com a nossa equipe
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Tire suas dúvidas e conheça a proteção ideal para a sua cirurgia.
          </p>
          <Button asChild size="lg" className="bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,40%)] text-white rounded-full px-10 font-semibold">
            <a
              href={buildWhatsAppUrl("Olá, quero ficar protegido! Gostaria de mais informações sobre a proteção cirúrgica.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Quero ficar protegido
            </a>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
