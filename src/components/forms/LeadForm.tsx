"use client";

import { PaperPlaneTilt, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { useState } from "react";
import { validateLeadPayload } from "@/src/lib/lead-validation";
import type { LeadPayload } from "@/src/types/portfolio";

const emptyLead: LeadPayload = {
  name: "",
  company: "",
  whatsapp: "",
  email: "",
  city: "",
  propertyCount: "",
  projectType: "",
  message: "",
};

type FormStatus =
  | { kind: "idle"; message: "" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export function LeadForm({ compact = false }: { compact?: boolean }) {
  const [values, setValues] = useState<LeadPayload>(emptyLead);
  const [errors, setErrors] = useState<Partial<Record<keyof LeadPayload, string>>>({});
  const [status, setStatus] = useState<FormStatus>({ kind: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field: keyof LeadPayload, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status.kind !== "idle") setStatus({ kind: "idle", message: "" });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateLeadPayload(values);
    if (!validation.ok) {
      setErrors(validation.errors);
      setStatus({
        kind: "error",
        message: "Revise os campos destacados para enviar a solicitação.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      if (!response.ok) throw new Error("lead-request-failed");

      setStatus({
        kind: "success",
        message:
          "Obrigado. Recebemos suas informações e em breve a equipe da Guded entra em contato para combinar os próximos passos.",
      });
      setValues(emptyLead);
    } catch {
      setStatus({
        kind: "error",
        message:
          "Não foi possível processar o envio agora. Você ainda pode iniciar a conversa pelo WhatsApp.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className={`lead-form ${compact ? "is-compact" : ""}`} onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <Field
          label="Nome"
          name="name"
          value={values.name}
          error={errors.name}
          onChange={updateField}
        />
        <Field
          label="Empresa"
          name="company"
          value={values.company}
          error={errors.company}
          onChange={updateField}
        />
        <Field
          label="WhatsApp"
          name="whatsapp"
          type="tel"
          value={values.whatsapp}
          error={errors.whatsapp}
          onChange={updateField}
        />
        <Field
          label="E-mail"
          name="email"
          type="email"
          value={values.email}
          error={errors.email}
          onChange={updateField}
        />
        <Field
          label="Cidade"
          name="city"
          value={values.city}
          error={errors.city}
          onChange={updateField}
        />
        <Field
          label="Quantidade aproximada de ambientes"
          name="propertyCount"
          value={values.propertyCount}
          error={errors.propertyCount}
          onChange={updateField}
        />
        <label className="field">
          <span>Tipo de projeto</span>
          <select
            value={values.projectType}
            onChange={(event) => updateField("projectType", event.target.value)}
            aria-invalid={Boolean(errors.projectType)}
          >
            <option value="">Selecione</option>
            <option>Restaurante, bar ou cafeteria</option>
            <option>Hotel, pousada ou turismo</option>
            <option>Loja ou comércio local</option>
            <option>Clínica, consultório ou saúde</option>
            <option>Academia, escola ou curso</option>
            <option>Empresa, showroom ou sede</option>
            <option>Imóvel ou empreendimento</option>
            <option>Outro formato</option>
          </select>
          {errors.projectType ? <small>{errors.projectType}</small> : null}
        </label>
        <label className="field field-wide">
          <span>Mensagem</span>
          <textarea
            value={values.message}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder="Conte o tipo de negócio, quais ambientes precisam aparecer e onde o material será usado."
            rows={compact ? 4 : 5}
          />
        </label>
      </div>

      <div className="form-actions">
        <button className="button button-primary" type="submit" disabled={isSubmitting}>
          <span>{isSubmitting ? "Enviando..." : "Enviar informações"}</span>
          <PaperPlaneTilt aria-hidden="true" size={18} weight="bold" />
        </button>
      </div>

      {status.kind === "success" ? (
        <div className="form-success-card" aria-live="polite">
          <Image
            src="/brand/guded-up-mark-transparent.png"
            alt=""
            width={52}
            height={52}
            unoptimized
          />
          <div>
            <strong>Informações enviadas.</strong>
            <span>{status.message}</span>
          </div>
        </div>
      ) : (
        <p className={`form-status ${status.kind}`} aria-live="polite">
          {status.kind === "error" ? <WarningCircle aria-hidden="true" size={18} weight="fill" /> : null}
          <span>{status.message}</span>
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  value,
  error,
  type = "text",
  onChange,
}: {
  label: string;
  name: keyof LeadPayload;
  value: string;
  error?: string;
  type?: string;
  onChange: (name: keyof LeadPayload, value: string) => void;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
        aria-invalid={Boolean(error)}
      />
      {error ? <small>{error}</small> : null}
    </label>
  );
}
