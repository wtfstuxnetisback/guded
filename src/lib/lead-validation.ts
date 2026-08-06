import type { LeadPayload } from "@/src/types/portfolio";

export type LeadValidationResult =
  | { ok: true; data: LeadPayload }
  | { ok: false; errors: Partial<Record<keyof LeadPayload, string>> };

const requiredFields: Array<keyof LeadPayload> = [
  "name",
  "company",
  "whatsapp",
  "email",
  "city",
  "projectType",
];

export function validateLeadPayload(value: unknown): LeadValidationResult {
  if (!isRecord(value)) {
    return { ok: false, errors: { name: "Dados inválidos." } };
  }

  const data: LeadPayload = {
    name: toText(value.name),
    company: toText(value.company),
    whatsapp: toText(value.whatsapp),
    email: toText(value.email),
    city: toText(value.city),
    propertyCount: toText(value.propertyCount),
    projectType: toText(value.projectType),
    message: toText(value.message),
  };

  const errors: Partial<Record<keyof LeadPayload, string>> = {};

  for (const field of requiredFields) {
    if (!data[field]) errors[field] = "Preencha este campo.";
  }

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Informe um e-mail válido.";
  }

  if (data.whatsapp && data.whatsapp.replace(/\D/g, "").length < 10) {
    errors.whatsapp = "Informe um WhatsApp com DDD.";
  }

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, data };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function toText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}
