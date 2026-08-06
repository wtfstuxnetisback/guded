import Image from "next/image";
import { ChatCircleText, EnvelopeSimple, MapPin } from "@phosphor-icons/react/dist/ssr";
import { siteConfig, whatsappUrl } from "@/src/data/site-config";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <a className="brand footer-brand brand-logo" href="#inicio" aria-label="Guded.Up - Página inicial">
            <Image
              src="/brand/guded-up-horizontal-transparent.png"
              alt="Guded.Up Marketing & Publicidade"
              width={360}
              height={80}
              unoptimized
            />
          </a>
          <p>{siteConfig.valueProposition}</p>
        </div>

        <div>
          <h2>Navegação</h2>
          <ul>
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2>Contato</h2>
          <ul className="footer-contact">
            <li>
              <ChatCircleText aria-hidden="true" size={18} weight="regular" />
              <a href={whatsappUrl()} target="_blank" rel="noreferrer">
                WhatsApp comercial
              </a>
            </li>
            <li>
              <EnvelopeSimple aria-hidden="true" size={18} weight="regular" />
              <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
            </li>
            <li>
              <MapPin aria-hidden="true" size={18} weight="regular" />
              <span>{siteConfig.contact.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Guded.Up. Todos os direitos reservados.</span>
        <span>Tour 360 e ficha do Google para negócios locais.</span>
      </div>
    </footer>
  );
}
