import { LeadForm } from "@/src/components/forms/LeadForm";
import { ButtonLink } from "@/src/components/ui/ButtonLink";
import { whatsappUrl } from "@/src/data/site-config";

export function CTASection({ compactForm = false }: { compactForm?: boolean }) {
  return (
    <section className="final-cta" id="demonstracao">
      <div className="final-cta-copy">
        <span className="eyebrow">Próximo passo</span>
        <h2>Peça uma demonstração no ambiente do seu próprio negócio.</h2>
        <p>
          A Guded vai até o local, capta as imagens 360 e monta uma apresentação profissional para valorizar a empresa no Google e no atendimento.
        </p>
        <div className="cta-row">
          <ButtonLink href={whatsappUrl()} variant="secondary" external>
            Falar pelo WhatsApp
          </ButtonLink>
        </div>
      </div>
      <LeadForm compact={compactForm} />
    </section>
  );
}
