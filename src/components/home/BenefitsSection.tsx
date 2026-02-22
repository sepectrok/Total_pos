import { ShieldCheck, DollarSign, Heart, Smartphone } from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Cobertura para intercorrências",
    description: "Proteção financeira contra complicações inesperadas durante e após a cirurgia.",
  },
  {
    icon: DollarSign,
    title: "Reembolso de despesas médicas",
    description: "Receba reembolso de custos extras decorrentes de complicações cirúrgicas.",
  },
  {
    icon: Heart,
    title: "Atendimento humanizado",
    description: "Acompanhamento personalizado durante todo o processo, do início ao fim.",
  },
  {
    icon: Smartphone,
    title: "Contratação 100% online",
    description: "Simule, contrate e gerencie sua proteção de forma totalmente digital.",
  },
];

export function BenefitsSection() {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Por que contratar?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            De <strong className="text-foreground">4% a 10%</strong> das cirurgias apresentam complicações. Intercorrências geram custos inesperados que podem comprometer seu planejamento financeiro.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="bg-background rounded-2xl p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 border border-border/50"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                <benefit.icon className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
