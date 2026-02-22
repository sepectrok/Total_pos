import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import businessProfessional from "@/assets/business-professional.jpg";
import doctorStethoscope from "@/assets/doctor-stethoscope.jpg";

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

export default function ComoFunciona() {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary to-secondary/30">
        <div className="container-narrow mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Como funciona a proteção cirúrgica
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Conheça o Cirurgia Segura e descubra como proteger pacientes e profissionais de saúde.
          </p>
        </div>
      </section>

      {/* Section: Para Pacientes */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          {/* Image + Header */}
          <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
            <div className="w-full md:w-[260px] shrink-0">
              <img
                src={businessProfessional}
                alt="Profissional de confiança"
                className="rounded-2xl shadow-md object-cover w-full h-[320px] bg-background"
              />
            </div>
            <div className="flex-1">
              {/* Small black header label */}
              <div className="inline-block bg-foreground rounded-lg px-6 py-3 mb-6">
                <h2 className="font-display text-xl md:text-2xl font-bold text-primary-foreground">
                  Para Pacientes
                </h2>
              </div>

              <h3 className="font-display text-xl md:text-2xl font-bold text-accent mb-4 leading-snug">
                Segurança e proteção a um clique de você.
              </h3>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Fale com seu médico sobre seu interesse na proteção financeira oferecida pelo Cirurgia Segura e peça que ele faça o cadastro clicando{" "}
                <a href="#" className="text-accent underline font-semibold hover:text-accent/80 transition-colors">AQUI</a>.
              </p>
            </div>
          </div>

          {/* Text content on white background */}
          <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
            <p>
              Se ele já for cadastrado no Cirurgia Segura, basta acessar o sistema pelo site ou aplicativo e realizar o cadastro do procedimento cirúrgico, fornecendo os seus dados pessoais, os detalhes sobre o seu estado de saúde e a cirurgia pretendida.
            </p>
            <p>
              Os dados serão incluídos no sistema Cirurgia Segura, que avaliará o seu grau de risco e a complexidade da cirurgia. O valor da contratação/adesão será calculado automaticamente pelo sistema, após a inclusão dos dados. O pagamento deverá ser realizado até 24 horas antes da cirurgia.
            </p>
            <p className="font-medium text-foreground">
              O Cirurgia Segura está disponível para as seguintes especialidades médicas:
            </p>
          </div>

          {/* Specialties */}
          <div className="flex flex-wrap gap-3 mb-8">
            {specialties.map((spec) => (
              <Link
                key={spec.slug}
                to={`/especialidades/${spec.slug}`}
                className="bg-muted text-foreground border border-border px-5 py-2.5 rounded-full text-sm font-medium hover:bg-secondary/20 transition-colors"
              >
                {spec.name}
              </Link>
            ))}
          </div>

          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 font-semibold">
            <Link to="/simulacao">
              Simule seu orçamento
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-border" />

      {/* Section: Para Médicos */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          {/* Image + Header */}
          <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
            <div className="w-full md:w-[260px] shrink-0">
              <img
                src={doctorStethoscope}
                alt="Médico com estetoscópio"
                className="rounded-2xl shadow-md object-cover w-full h-[320px] bg-background"
              />
            </div>
            <div className="flex-1">
              {/* Small black header label */}
              <div className="inline-block bg-foreground rounded-lg px-6 py-3 mb-6">
                <h2 className="font-display text-xl md:text-2xl font-bold text-primary-foreground">
                  Para Médicos
                </h2>
              </div>

              <h3 className="font-display text-lg md:text-xl font-bold text-accent mb-4 leading-snug">
                Para o sucesso de uma cirurgia, o primeiro passo é ser o melhor profissional. O segundo é ter Cirurgia Segura.
              </h3>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Preserve sua tranquilidade e proteja seus pacientes contra as despesas financeiras ocasionadas por intercorrências cirúrgicas.
              </p>
              <p className="mb-4">
                <a href="#" className="text-accent underline font-semibold hover:text-accent/80 transition-colors">
                  Cadastre-se no Cirurgia Segura
                </a>
              </p>
            </div>
          </div>

          {/* Text content on white background */}
          <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
            <p>
              É fácil e rápido. Você pode acessar o sistema pelo link acima e realizar o seu cadastro. Um representante de vendas entrará em contato para sanar suas dúvidas antes da primeira contratação.
            </p>
            <p>
              Uma vez cadastrado, basta começar a usar para proteger os procedimentos cirúrgicos, fornecendo os dados pessoais do paciente e detalhes sobre o estado de saúde.
            </p>
            <p>
              Os dados serão incluídos no sistema Cirurgia Segura, que avaliará o grau de risco do paciente e a complexidade da cirurgia. O valor da contratação/adesão será calculado automaticamente pelo sistema, após a inclusão dos dados. O pagamento deverá ser realizado até 24 horas antes da cirurgia.
            </p>
          </div>

          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 font-semibold">
            <a href="#" rel="noopener noreferrer">
              Quero proteger meus pacientes
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <WhatsAppCTA />
    </Layout>
  );
}
