import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { buildWhatsAppUrl } from "@/lib/constants";
import { ArrowRight, Star } from "lucide-react";

const SPECIALTIES: Record<string, string[]> = {
  "Cirurgia Plástica": [
    "Abdominoplastia",
    "Mamoplastia (Prótese de Silicone)",
    "Mastopexia",
    "Rinoplastia",
    "Lipoaspiração",
    "Blefaroplastia",
    "Ritidoplastia (Lifting Facial)",
    "Otoplastia",
  ],
  "Ginecologia": [
    "Histerectomia",
    "Miomectomia",
    "Laqueadura",
    "Curetagem",
    "Conização",
    "Ooforectomia",
    "Perineoplastia",
    "Ninfoplastia",
  ],
  "Otorrinolaringologia": [
    "Septoplastia",
    "Amigdalectomia",
    "Adenoidectomia",
    "Timpanoplastia",
    "Turbinectomia",
    "Estapedotomia",
  ],
  "Oftalmologia": [
    "Cirurgia de Catarata",
    "Cirurgia Refrativa (LASIK)",
    "Vitrectomia",
    "Trabeculectomia",
    "Transplante de Córnea",
    "Cirurgia de Pterígio",
  ],
};

const DISEASES = [
  "Asma",
  "Bronquite",
  "Cardiopatia",
  "Diabetes",
  "Dislipidermias",
  "Doenças Psiquiátricas",
  "Hipertensão",
];

export default function Simulacao() {
  const [form, setForm] = useState({
    name: "", birthDate: "", email: "", phone: "",
    height: "", weight: "", gender: "",
    isSmoker: "nao", specialty: "", procedure: "",
    city: "", surgeryValue: "",
    extendProtection: "nao", infectionProtection: "nao",
    otherDisease: "",
  });
  const [selectedDiseases, setSelectedDiseases] = useState<string[]>([]);
  const [hasOtherDisease, setHasOtherDisease] = useState(false);
  const [result, setResult] = useState<{ essential: number; premium: number } | null>(null);

  const update = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }));

  const toggleDisease = (disease: string) => {
    setSelectedDiseases(prev =>
      prev.includes(disease) ? prev.filter(d => d !== disease) : [...prev, disease]
    );
  };

  const getAge = () => {
    if (!form.birthDate) return 30;
    const parts = form.birthDate.split("/");
    if (parts.length !== 3) return 30;
    const birth = new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
    if (isNaN(birth.getTime())) return 30;
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    if (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age--;
    return age;
  };

  const handleCalculate = () => {
    if (!form.name || !form.specialty || !form.procedure || !form.surgeryValue) return;

    const age = getAge();
    const surgeryValue = parseFloat(form.surgeryValue);
    const hasComorbidities = selectedDiseases.length > 0 || hasOtherDisease;

    // Placeholder formula — será refinada amanhã
    let baseRate = 0.035;
    if (age > 60) baseRate += 0.02;
    else if (age > 45) baseRate += 0.01;
    else if (age < 25) baseRate -= 0.005;

    if (form.isSmoker === "sim") baseRate += 0.015;
    if (hasComorbidities) baseRate += 0.02;

    const complexSpecialties = ["Cirurgia Plástica"];
    if (complexSpecialties.includes(form.specialty)) baseRate += 0.01;

    let essential = Math.max(surgeryValue * baseRate, 199);
    let premium = Math.max(surgeryValue * (baseRate + 0.025), 349);

    // Add-ons
    if (form.infectionProtection === "sim") {
      essential += 520;
      premium += 520;
    }
    if (form.extendProtection === "sim") {
      essential *= 1.5;
      premium *= 1.5;
    }

    setResult({
      essential: Math.round(essential * 100) / 100,
      premium: Math.round(premium * 100) / 100,
    });
  };

  const allDiseases = [
    ...selectedDiseases,
    ...(hasOtherDisease && form.otherDisease ? [form.otherDisease] : []),
  ];

  const whatsappMessage = `Olá! Gostaria de finalizar minha contratação na Total Pós.\n\nNome: ${form.name}\nData de nascimento: ${form.birthDate}\nE-mail: ${form.email}\nTelefone: ${form.phone}\nGênero: ${form.gender}\nAltura: ${form.height}cm | Peso: ${form.weight}kg\nFumante: ${form.isSmoker === "sim" ? "Sim" : "Não"}\nDoenças: ${allDiseases.length > 0 ? allDiseases.join(", ") : "Nenhuma"}\nEspecialidade: ${form.specialty}\nProcedimento: ${form.procedure}\nExtensão 30 dias: ${form.extendProtection === "sim" ? "Sim" : "Não"}\nProteção infecções: ${form.infectionProtection === "sim" ? "Sim" : "Não"}\nValor estimado: R$ ${form.surgeryValue}\n\nPlano Essencial: R$ ${result?.essential?.toFixed(2) || "---"}\nPlano Premium: R$ ${result?.premium?.toFixed(2) || "---"}`;

  const procedures = form.specialty ? SPECIALTIES[form.specialty] || [] : [];

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits.length ? `(${digits}` : "";
    if (digits.length <= 6) return `(${digits.slice(0, 2)})${digits.slice(2)}`;
    return `(${digits.slice(0, 2)})${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const formatDate = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  };

  return (
    <Layout>
      <section className="section-padding bg-gradient-to-br from-primary to-secondary/30">
        <div className="container-narrow mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Simulação completa
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Preencha seus dados e descubra o plano ideal para proteger sua cirurgia.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow mx-auto max-w-3xl">
          {!result ? (
            <div className="bg-background rounded-2xl p-6 md:p-10 shadow-lg border border-border/50">
              {/* Dados pessoais */}
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">Dados pessoais</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="sm:col-span-2">
                  <Label className="text-foreground font-medium">Nome completo</Label>
                  <Input value={form.name} onChange={e => update("name", e.target.value)} placeholder="Seu nome completo" className="mt-1.5" />
                </div>
                <div>
                  <Label className="text-foreground font-medium">Data de nascimento</Label>
                  <Input
                    value={form.birthDate}
                    onChange={e => update("birthDate", formatDate(e.target.value))}
                    placeholder="dd/mm/aaaa"
                    className="mt-1.5"
                    maxLength={10}
                  />
                </div>
                <div>
                  <Label className="text-foreground font-medium">E-mail</Label>
                  <Input type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="seu@email.com" className="mt-1.5" />
                </div>
                <div>
                  <Label className="text-foreground font-medium">Telefone</Label>
                  <Input
                    value={form.phone}
                    onChange={e => update("phone", formatPhone(e.target.value))}
                    placeholder="(xx)xxxxx-xxxx"
                    className="mt-1.5"
                    maxLength={14}
                  />
                </div>
                <div>
                  <Label className="text-foreground font-medium">Gênero</Label>
                  <Select value={form.gender} onValueChange={v => update("gender", v)}>
                    <SelectTrigger className="mt-1.5"><SelectValue placeholder="Selecione" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="masculino">Masculino</SelectItem>
                      <SelectItem value="feminino">Feminino</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-foreground font-medium">Altura (cm)</Label>
                  <Input type="number" value={form.height} onChange={e => update("height", e.target.value)} placeholder="Ex: 170" className="mt-1.5" />
                </div>
                <div>
                  <Label className="text-foreground font-medium">Peso (kg)</Label>
                  <Input type="number" value={form.weight} onChange={e => update("weight", e.target.value)} placeholder="Ex: 70" className="mt-1.5" />
                </div>
              </div>

              {/* Saúde */}
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">Informações de saúde</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <Label className="text-foreground font-medium">É fumante?</Label>
                  <Select value={form.isSmoker} onValueChange={v => update("isSmoker", v)}>
                    <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nao">Não</SelectItem>
                      <SelectItem value="sim">Sim</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mb-6">
                <Label className="text-foreground font-medium mb-3 block">Possui alguma dessas doenças?</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {DISEASES.map(disease => (
                    <label key={disease} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedDiseases.includes(disease)}
                        onCheckedChange={() => toggleDisease(disease)}
                      />
                      <span className="text-sm text-foreground">{disease}</span>
                    </label>
                  ))}
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={hasOtherDisease}
                      onCheckedChange={(checked) => setHasOtherDisease(!!checked)}
                    />
                    <span className="text-sm text-foreground">Outras</span>
                  </label>
                </div>
                {hasOtherDisease && (
                  <Input
                    value={form.otherDisease}
                    onChange={e => update("otherDisease", e.target.value)}
                    placeholder="Descreva a doença"
                    className="mt-3 max-w-sm"
                  />
                )}
              </div>

              {/* Cirurgia */}
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">Dados da cirurgia</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="sm:col-span-2">
                  <Label className="text-foreground font-medium">Especialidade</Label>
                  <Select value={form.specialty} onValueChange={v => { update("specialty", v); update("procedure", ""); }}>
                    <SelectTrigger className="mt-1.5"><SelectValue placeholder="Selecione a especialidade" /></SelectTrigger>
                    <SelectContent>
                      {Object.keys(SPECIALTIES).map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                {procedures.length > 0 && (
                  <div className="sm:col-span-2">
                    <Label className="text-foreground font-medium">Procedimento</Label>
                    <Select value={form.procedure} onValueChange={v => update("procedure", v)}>
                      <SelectTrigger className="mt-1.5"><SelectValue placeholder="Selecione o procedimento" /></SelectTrigger>
                      <SelectContent>
                        {procedures.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                )}
                <div className="sm:col-span-2">
                  <Label className="text-foreground font-medium">Valor estimado da cirurgia (R$)</Label>
                  <Input type="number" value={form.surgeryValue} onChange={e => update("surgeryValue", e.target.value)} placeholder="Ex: 25000" className="mt-1.5" />
                </div>
              </div>

              {/* Add-ons */}
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">Coberturas adicionais</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div>
                  <Label className="text-foreground font-medium">Estender proteção por 30 dias?</Label>
                  <p className="text-xs text-muted-foreground mb-1.5">Adicional de 50% sobre o valor final</p>
                  <Select value={form.extendProtection} onValueChange={v => update("extendProtection", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nao">Não</SelectItem>
                      <SelectItem value="sim">Sim</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-foreground font-medium">Aderir proteção de infecções?</Label>
                  <p className="text-xs text-muted-foreground mb-1.5">Adicional de R$ 520,00</p>
                  <Select value={form.infectionProtection} onValueChange={v => update("infectionProtection", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nao">Não</SelectItem>
                      <SelectItem value="sim">Sim</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button onClick={handleCalculate} size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full text-base font-semibold">
                Calcular Proteção <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-background rounded-2xl p-8 border border-border/50 shadow-sm text-center">
                  <h3 className="font-display text-lg font-semibold text-muted-foreground mb-1">Plano Essencial</h3>
                  <p className="font-display text-4xl font-bold text-foreground mb-2">
                    R$ {result.essential.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground mb-6">Proteção básica para intercorrências</p>
                  <ul className="text-sm text-muted-foreground text-left space-y-2 mb-6">
                    <li className="flex gap-2"><span className="text-accent">✓</span> Cobertura para complicações</li>
                    <li className="flex gap-2"><span className="text-accent">✓</span> Reembolso de despesas</li>
                    <li className="flex gap-2"><span className="text-accent">✓</span> Atendimento via WhatsApp</li>
                  </ul>
                  <Button asChild className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full font-semibold">
                    <a href={buildWhatsAppUrl(whatsappMessage)} target="_blank" rel="noopener noreferrer">
                      Escolher Essencial
                    </a>
                  </Button>
                </div>

                <div className="bg-background rounded-2xl p-8 border-2 border-accent shadow-lg text-center relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
                    <Star className="h-3 w-3" /> Recomendado
                  </div>
                  <h3 className="font-display text-lg font-semibold text-muted-foreground mb-1">Plano Premium</h3>
                  <p className="font-display text-4xl font-bold text-accent mb-2">
                    R$ {result.premium.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground mb-6">Proteção completa e ampliada</p>
                  <ul className="text-sm text-muted-foreground text-left space-y-2 mb-6">
                    <li className="flex gap-2"><span className="text-accent">✓</span> Tudo do Essencial</li>
                    <li className="flex gap-2"><span className="text-accent">✓</span> Cobertura ampliada</li>
                    <li className="flex gap-2"><span className="text-accent">✓</span> Atendimento prioritário 24h</li>
                    <li className="flex gap-2"><span className="text-accent">✓</span> Acompanhamento personalizado</li>
                  </ul>
                  <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full font-semibold">
                    <a href={buildWhatsAppUrl(whatsappMessage)} target="_blank" rel="noopener noreferrer">
                      Escolher Premium
                    </a>
                  </Button>
                </div>
              </div>

              <button onClick={() => setResult(null)} className="block mx-auto text-sm text-muted-foreground hover:text-foreground transition-colors">
                ← Refazer simulação
              </button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
