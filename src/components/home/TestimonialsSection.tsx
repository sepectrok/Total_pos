import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Maria Fernanda S.",
    surgery: "Cirurgia Plástica",
    text: "Tive uma complicação pós-operatória e graças à Total Pós não precisei me preocupar com os custos extras. Atendimento incrível!",
    rating: 5,
  },
  {
    name: "Carlos Eduardo R.",
    surgery: "Cirurgia Ortopédica",
    text: "A simulação foi rápida e o valor muito justo. Me senti seguro para realizar minha cirurgia sabendo que estava protegido.",
    rating: 5,
  },
  {
    name: "Ana Paula M.",
    surgery: "Cirurgia Ginecológica",
    text: "Processo 100% online e sem burocracia. Recomendo para qualquer pessoa que vai fazer uma cirurgia eletiva.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="section-padding">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Milhares de pacientes já protegeram suas cirurgias com a Total Pós.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-background rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-4 text-sm">"{t.text}"</p>
              <div>
                <p className="font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.surgery}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
