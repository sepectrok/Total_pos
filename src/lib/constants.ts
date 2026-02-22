export const WHATSAPP_NUMBER = "5585992855741";
export const COMPANY_NAME = "Total Pós";
export const COMPANY_TAGLINE = "Proteção Completa Pós-Cirurgia";
export const CNPJ = "00.000.000/0001-00";

export const SURGERY_TYPES = [
  "Cirurgia Plástica",
  "Cirurgia Ginecológica",
  "Cirurgia Ortopédica",
  "Cirurgia Urológica",
  "Cirurgia Oftalmológica",
  "Cirurgia Geral",
  "Cirurgia Vascular",
  "Cirurgia Otorrinolaringológica",
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function calculatePremium(params: {
  age: number;
  surgeryValue: number;
  isSmoker: boolean;
  hasComorbidities: boolean;
  surgeryType: string;
}): { essential: number; premium: number } {
  const { age, surgeryValue, isSmoker, hasComorbidities, surgeryType } = params;

  let baseRate = 0.035;

  if (age > 60) baseRate += 0.02;
  else if (age > 45) baseRate += 0.01;
  else if (age < 25) baseRate -= 0.005;

  if (isSmoker) baseRate += 0.015;
  if (hasComorbidities) baseRate += 0.02;

  const complexSurgeries = ["Cirurgia Plástica", "Cirurgia Ortopédica", "Cirurgia Vascular"];
  if (complexSurgeries.includes(surgeryType)) baseRate += 0.01;

  const essential = Math.max(surgeryValue * baseRate, 199);
  const premium = Math.max(surgeryValue * (baseRate + 0.025), 349);

  return {
    essential: Math.round(essential * 100) / 100,
    premium: Math.round(premium * 100) / 100,
  };
}
