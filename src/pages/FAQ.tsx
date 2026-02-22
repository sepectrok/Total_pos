import { Layout } from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";

const faqs = [
  { q: "Posso contratar após marcar a cirurgia?", a: "Sim! Você pode contratar a proteção a qualquer momento antes da cirurgia. Recomendamos contratar o quanto antes para garantir a cobertura completa." },
  { q: "Existe carência?", a: "O período de carência varia conforme o plano escolhido. Em geral, a proteção pode ser ativada em até 48 horas após a confirmação da contratação." },
  { q: "Quais cirurgias são elegíveis?", a: "Cobrimos cirurgias eletivas de diversas especialidades: plástica, ortopédica, ginecológica, urológica, oftalmológica, geral, vascular e otorrinolaringológica." },
  { q: "Como recebo o reembolso?", a: "Após a ocorrência de uma intercorrência coberta, basta enviar a documentação necessária. O reembolso é processado em até 5 dias úteis após a aprovação." },
  { q: "O seguro substitui o plano de saúde?", a: "Não. A proteção da Total Pós é um complemento ao plano de saúde ou ao atendimento particular, cobrindo especificamente os custos extras gerados por complicações cirúrgicas." },
  { q: "Qual o prazo de cobertura?", a: "A cobertura se estende por até 30 dias após o procedimento cirúrgico, período em que a maioria das complicações pode ocorrer." },
];

export default function FAQ() {
  return (
    <Layout>
      <section className="section-padding bg-gradient-to-br from-primary to-secondary/30">
        <div className="container-narrow mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Perguntas Frequentes
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Tire suas dúvidas sobre a proteção cirúrgica da Total Pós.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border rounded-xl px-6 bg-background">
                  <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <WhatsAppCTA />
    </Layout>
  );
}
