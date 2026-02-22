import { Layout } from "@/components/Layout";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";

export const specialtiesData: Record<string, {
  name: string;
  icon: string;
  description: string;
  risks: string[];
  stats: string;
  examples: string[];
  benefits: string[];
}> = {
  plastica: {
    name: "Cirurgia Plástica",
    icon: "✨",
    description: "Procedimentos estéticos e reparadores que visam melhorar a aparência ou corrigir defeitos.",
    risks: ["Infecção no local da incisão", "Hematomas e seromas", "Necrose tecidual", "Cicatrização anormal"],
    stats: "Cerca de 8% das cirurgias plásticas apresentam algum tipo de complicação pós-operatória.",
    examples: ["Necessidade de drenagem de hematoma", "Tratamento de infecção com antibióticos IV", "Reintervenção por resultado insatisfatório"],
    benefits: ["Cobertura para reoperações", "Reembolso de medicações extras", "Suporte para internação prolongada"],
  },
  ginecologica: {
    name: "Cirurgia Ginecológica",
    icon: "🩺",
    description: "Procedimentos relacionados ao sistema reprodutor feminino, incluindo histerectomia, miomectomia e outros.",
    risks: ["Hemorragia pós-operatória", "Lesão de órgãos adjacentes", "Infecção pélvica", "Trombose venosa"],
    stats: "Aproximadamente 5% das cirurgias ginecológicas apresentam complicações.",
    examples: ["Transfusão sanguínea não prevista", "Antibioticoterapia prolongada", "Internação em UTI"],
    benefits: ["Cobertura para complicações hemorrágicas", "Reembolso de exames adicionais", "Suporte financeiro para reinternação"],
  },
  ortopedica: {
    name: "Cirurgia Ortopédica",
    icon: "🦴",
    description: "Procedimentos no sistema musculoesquelético, incluindo artroscopias, próteses e correções ósseas.",
    risks: ["Infecção de prótese", "Tromboembolismo", "Falha na consolidação óssea", "Lesão nervosa"],
    stats: "Cerca de 6% das cirurgias ortopédicas apresentam alguma intercorrência.",
    examples: ["Revisão de prótese infectada", "Tratamento anticoagulante prolongado", "Fisioterapia intensiva não prevista"],
    benefits: ["Cobertura para revisão cirúrgica", "Reembolso de tratamentos complementares", "Suporte para reabilitação prolongada"],
  },
  urologica: {
    name: "Cirurgia Urológica",
    icon: "🏥",
    description: "Procedimentos no sistema urinário e reprodutor masculino, como prostatectomia e litotripsia.",
    risks: ["Sangramento", "Infecção urinária", "Lesão ureteral", "Incontinência temporária"],
    stats: "Aproximadamente 4% das cirurgias urológicas apresentam complicações.",
    examples: ["Cateterismo prolongado", "Tratamento de infecção hospitalar", "Reintervenção endoscópica"],
    benefits: ["Cobertura para procedimentos complementares", "Reembolso de materiais especiais", "Suporte para acompanhamento prolongado"],
  },
  oftalmologica: {
    name: "Cirurgia Oftalmológica",
    icon: "👁",
    description: "Procedimentos nos olhos, incluindo catarata, correção refrativa e cirurgias de retina.",
    risks: ["Infecção ocular", "Descolamento de retina", "Edema macular", "Aumento da pressão intraocular"],
    stats: "Cerca de 3% das cirurgias oftalmológicas apresentam intercorrências.",
    examples: ["Tratamento de endoftalmite", "Reoperação para ajuste refrativo", "Terapia a laser de emergência"],
    benefits: ["Cobertura para reintervenções", "Reembolso de colírios e medicações especiais", "Suporte para consultas de acompanhamento"],
  },
  geral: {
    name: "Cirurgia Geral",
    icon: "⚕️",
    description: "Procedimentos abdominais, de parede e outros, como colecistectomia, hérnia e apendicectomia eletiva.",
    risks: ["Infecção de ferida operatória", "Aderências abdominais", "Hemorragia", "Fístulas"],
    stats: "Aproximadamente 7% das cirurgias gerais apresentam alguma complicação.",
    examples: ["Drenagem de abscesso", "Reoperação por sangramento", "Internação prolongada por íleo paralítico"],
    benefits: ["Cobertura para complicações abdominais", "Reembolso de exames de imagem extras", "Suporte para nutrição parenteral"],
  },
  vascular: {
    name: "Cirurgia Vascular",
    icon: "🫀",
    description: "Procedimentos no sistema circulatório, incluindo varizes, aneurismas e revascularização.",
    risks: ["Trombose", "Hemorragia", "Infecção de prótese vascular", "Isquemia"],
    stats: "Cerca de 9% das cirurgias vasculares apresentam complicações.",
    examples: ["Trombectomia de emergência", "Tratamento anticoagulante intensivo", "Internação em UTI vascular"],
    benefits: ["Cobertura para procedimentos de emergência", "Reembolso de medicações especiais", "Suporte para reabilitação vascular"],
  },
  otorrinolaringologica: {
    name: "Cirurgia Otorrinolaringológica",
    icon: "👂",
    description: "Procedimentos no ouvido, nariz e garganta, incluindo septoplastia, amigdalectomia e timpanoplastia.",
    risks: ["Hemorragia nasal", "Infecção local", "Alteração da voz", "Perfuração timpânica"],
    stats: "Aproximadamente 4% das cirurgias ORL apresentam intercorrências.",
    examples: ["Tamponamento nasal de emergência", "Antibioticoterapia prolongada", "Revisão cirúrgica"],
    benefits: ["Cobertura para complicações hemorrágicas", "Reembolso de curativos especiais", "Suporte para fonoterapia"],
  },
};

export default function Especialidades() {
  const { slug } = useParams();

  if (slug && specialtiesData[slug]) {
    const spec = specialtiesData[slug];
    return (
      <Layout>
        <section className="section-padding bg-gradient-to-br from-primary to-secondary/30">
          <div className="container-narrow mx-auto">
            <Link to="/especialidades" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground text-sm mb-6 transition-colors">
              <ArrowLeft className="h-4 w-4" /> Voltar para especialidades
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-5xl">{spec.icon}</span>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">{spec.name}</h1>
            </div>
            <p className="text-primary-foreground/80 text-lg mt-4 max-w-2xl">{spec.description}</p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-narrow mx-auto max-w-3xl">
            {/* Stats */}
            <div className="bg-secondary/10 rounded-2xl p-6 mb-10 text-center">
              <p className="text-lg text-foreground font-medium">{spec.stats}</p>
            </div>

            {/* Risks */}
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">Riscos comuns</h2>
            <div className="grid sm:grid-cols-2 gap-3 mb-10">
              {spec.risks.map((r, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl border border-border/50 bg-muted/30">
                  <div className="w-2 h-2 rounded-full bg-destructive shrink-0" />
                  <span className="text-sm text-foreground">{r}</span>
                </div>
              ))}
            </div>

            {/* Examples */}
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">Exemplos de intercorrências</h2>
            <ul className="space-y-2 mb-10">
              {spec.examples.map((e, i) => (
                <li key={i} className="flex gap-3 text-muted-foreground">
                  <span className="text-secondary font-bold">→</span> {e}
                </li>
              ))}
            </ul>

            {/* Benefits */}
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">Benefícios da proteção</h2>
            <ul className="space-y-2 mb-10">
              {spec.benefits.map((b, i) => (
                <li key={i} className="flex gap-3 text-muted-foreground">
                  <span className="text-accent font-bold">✓</span> {b}
                </li>
              ))}
            </ul>

            <Button asChild size="lg" className="w-full bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,40%)] text-white rounded-full font-semibold">
              <a href={buildWhatsAppUrl("Olá, quero ficar protegido! Gostaria de mais informações sobre a proteção cirúrgica.")} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                Quero ficar protegido
              </a>
            </Button>
          </div>
        </section>
        <WhatsAppCTA />
      </Layout>
    );
  }

  // Grid view
  return (
    <Layout>
      <section className="section-padding bg-gradient-to-br from-primary to-secondary/30">
        <div className="container-narrow mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Especialidades cobertas
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Oferecemos proteção financeira para as principais especialidades cirúrgicas.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(specialtiesData).map(([slug, spec]) => (
              <Link
                key={slug}
                to={`/especialidades/${slug}`}
                className="bg-background rounded-2xl p-6 border border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all text-center group"
              >
                <span className="text-4xl block mb-4">{spec.icon}</span>
                <h3 className="font-display font-semibold text-foreground group-hover:text-secondary transition-colors">
                  {spec.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-2">Ver detalhes →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <WhatsAppCTA />
    </Layout>
  );
}
