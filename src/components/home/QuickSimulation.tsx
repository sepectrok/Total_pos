import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SURGERY_TYPES, calculatePremium, buildWhatsAppUrl } from "@/lib/constants";
import { ArrowRight, Calculator } from "lucide-react";

export function QuickSimulation() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [surgeryType, setSurgeryType] = useState("");
  const [surgeryValue, setSurgeryValue] = useState("");
  const [isSmoker, setIsSmoker] = useState("nao");
  const [hasComorbidities, setHasComorbidities] = useState("nao");
  const [result, setResult] = useState<{ essential: number; premium: number } | null>(null);

  const handleCalculate = () => {
    if (!name || !age || !surgeryType || !surgeryValue) return;
    const premium = calculatePremium({
      age: parseInt(age),
      surgeryValue: parseFloat(surgeryValue),
      isSmoker: isSmoker === "sim",
      hasComorbidities: hasComorbidities === "sim",
      surgeryType,
    });
    setResult(premium);
  };

  const whatsappMessage = `Olá! Fiz uma simulação no site da Total Pós e gostaria de finalizar a contratação.\n\nNome: ${name}\nIdade: ${age} anos\nCirurgia: ${surgeryType}\nValor estimado: R$ ${surgeryValue}\nFumante: ${isSmoker === "sim" ? "Sim" : "Não"}\nComorbidades: ${hasComorbidities === "sim" ? "Sim" : "Não"}\nPlano estimado a partir de: R$ ${result?.essential?.toFixed(2) || "---"}`;

  return (
    <section id="simulacao-rapida" className="section-padding bg-muted/50">
      <div className="container-narrow mx-auto">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <Calculator className="h-4 w-4" />
              Simulação rápida
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Descubra o valor da sua proteção
            </h2>
            <p className="text-muted-foreground text-lg">
              Preencha os dados abaixo e receba uma estimativa instantânea.
            </p>
          </div>

          <div className="bg-background rounded-2xl p-6 md:p-8 shadow-lg border border-border/50">
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div>
                <Label htmlFor="name" className="text-foreground font-medium">Nome</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="age" className="text-foreground font-medium">Idade</Label>
                <Input id="age" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Ex: 35" className="mt-1.5" />
              </div>
              <div>
                <Label className="text-foreground font-medium">Tipo de cirurgia</Label>
                <Select value={surgeryType} onValueChange={setSurgeryType}>
                  <SelectTrigger className="mt-1.5"><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>
                    {SURGERY_TYPES.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="value" className="text-foreground font-medium">Valor estimado (R$)</Label>
                <Input id="value" type="number" value={surgeryValue} onChange={(e) => setSurgeryValue(e.target.value)} placeholder="Ex: 15000" className="mt-1.5" />
              </div>
              <div>
                <Label className="text-foreground font-medium">É fumante?</Label>
                <Select value={isSmoker} onValueChange={setIsSmoker}>
                  <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nao">Não</SelectItem>
                    <SelectItem value="sim">Sim</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-foreground font-medium">Possui comorbidades?</Label>
                <Select value={hasComorbidities} onValueChange={setHasComorbidities}>
                  <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nao">Não</SelectItem>
                    <SelectItem value="sim">Sim</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {!result ? (
              <Button onClick={handleCalculate} size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full text-base font-semibold">
                Calcular Proteção
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            ) : (
              <div className="text-center">
                <div className="bg-accent/10 rounded-2xl p-6 mb-4">
                  <p className="text-sm text-muted-foreground mb-1">Seu plano estimado a partir de</p>
                  <p className="font-display text-4xl font-bold text-accent">
                    R$ {result.essential.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Plano Essencial • Plano Premium a partir de R$ {result.premium.toFixed(2)}</p>
                </div>
                <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full text-base font-semibold">
                  <a href={buildWhatsAppUrl(whatsappMessage)} target="_blank" rel="noopener noreferrer">
                    Continuar no WhatsApp
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <button onClick={() => setResult(null)} className="text-sm text-muted-foreground mt-3 hover:text-foreground transition-colors">
                  Refazer simulação
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
