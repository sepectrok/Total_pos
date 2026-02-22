import { Calculator, FileText, MessageCircle, HeartPulse } from "lucide-react";

const steps = [
  {
    icon: Calculator,
    step: "01",
    title: "Faça sua simulação",
    description: "Preencha seus dados e descubra o valor da sua proteção em segundos.",
  },
  {
    icon: FileText,
    step: "02",
    title: "Receba seu orçamento",
    description: "Veja o plano ideal para o seu perfil com valores claros e transparentes.",
  },
  {
    icon: MessageCircle,
    step: "03",
    title: "Finalize via WhatsApp",
    description: "Converse com nossos especialistas e finalize a contratação de forma rápida.",
  },
  {
    icon: HeartPulse,
    step: "04",
    title: "Cirurgia com tranquilidade",
    description: "Realize seu procedimento sabendo que está financeiramente protegido.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="section-padding">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Como funciona?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Em apenas 4 passos simples, você garante sua proteção financeira.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative text-center group">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
              <div className="relative z-10 w-20 h-20 rounded-2xl bg-gradient-to-br from-secondary to-accent mx-auto flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform">
                <step.icon className="h-8 w-8 text-white" />
              </div>
              <span className="text-xs font-bold text-accent uppercase tracking-wider">Passo {step.step}</span>
              <h3 className="font-display font-semibold text-foreground mt-2 mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
