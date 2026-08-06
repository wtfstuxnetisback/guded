import Link from "next/link";
import { ArrowLeft, MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <main id="conteudo" className="not-found-page">
      <MagnifyingGlass aria-hidden="true" size={34} weight="regular" />
      <span className="eyebrow">404</span>
      <h1>Este ambiente não foi encontrado.</h1>
      <p>
        O link pode ter mudado ou o projeto ainda não foi publicado. Você pode voltar ao portfólio ou pedir uma demonstração para um ambiente semelhante.
      </p>
      <div className="cta-row">
        <Link className="button button-primary" href="/#portfolio">
          <span>Ver portfólio</span>
          <ArrowLeft aria-hidden="true" size={18} weight="bold" />
        </Link>
        <Link className="button button-secondary" href="/#demonstracao">
          <span>Pedir demonstração</span>
        </Link>
      </div>
    </main>
  );
}
