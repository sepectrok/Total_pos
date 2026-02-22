import { Layout } from "@/components/Layout";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { Stethoscope, Building2, FlaskConical, ScanLine, Droplets, Wind, BedDouble, Ambulance, Sparkles } from "lucide-react";
import doctorClipboard from "@/assets/doctor-clipboard.jpg";

const expenses = [
  {
    icon: Stethoscope,
    text: "Honorários médicos e custos diretamente vinculados ao procedimento cirúrgico",
  },
  {
    icon: Building2,
    text: "Utilização de centro cirúrgico e toda a infraestrutura hospitalar necessária",
  },
  {
    icon: FlaskConical,
    text: "Exames laboratoriais essenciais para diagnóstico e acompanhamento clínico",
  },
  {
    icon: ScanLine,
    text: "Exames de imagem e diagnóstico por imagem complementares",
  },
  {
    icon: Droplets,
    text: "Transfusões de sangue e uso de hemoderivados quando indicados",
  },
  {
    icon: Wind,
    text: "Oxigenoterapia convencional (exceto hiperbárica e ozonioterapia)",
  },
  {
    icon: BedDouble,
    text: "Internação em UTI e acomodação em apartamento, quando clinicamente necessárias",
  },
  {
    icon: Ambulance,
    text: "Transporte em ambulância com suporte básico ou avançado, em raio de até 100 km",
  },
  {
    icon: Sparkles,
    text: "Até 10 sessões de laserterapia para regeneração e reparo tecidual em caso de intercorrência pós-operatória",
  },
];

export default function DespesasMedicas() {
  return (
    <Layout>
      {/* Hero image with gradient fade */}
      <section className="relative">
        <div className="w-full h-[300px] md:h-[400px] relative overflow-hidden">
          <img
            src={doctorClipboard}
            alt="Médico preenchendo prontuário"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        </div>
      </section>

      {/* Title */}
      <section className="pt-8 pb-4 px-4">
        <div className="container-narrow mx-auto text-center">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Despesas Médicas Protegidas
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Conheça as despesas cobertas pela proteção Cirurgia Segura em caso de intercorrência cirúrgica.
          </p>
        </div>
      </section>

      {/* Expenses list */}
      <section className="section-padding pt-8">
        <div className="container-narrow mx-auto max-w-3xl">
          <div className="space-y-4">
            {expenses.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 border border-border/50"
                >
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-secondary" />
                  </div>
                  <p className="text-foreground leading-relaxed pt-1.5">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <WhatsAppCTA />
    </Layout>
  );
}
