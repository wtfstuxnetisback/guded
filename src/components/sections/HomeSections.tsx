import {
  ArrowRight,
  Barbell,
  Bed,
  Buildings,
  ChartLineUp,
  Clock,
  Compass,
  Devices,
  Eye,
  FirstAid,
  ForkKnife,
  GlobeHemisphereWest,
  GraduationCap,
  Handshake,
  HouseLine,
  ImageSquare,
  Link as LinkIcon,
  MapPinLine,
  Megaphone,
  OfficeChair,
  Path,
  SealCheck,
  ShareNetwork,
  Stack,
  Storefront,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import type { ElementType, ReactNode } from "react";
import { Reveal } from "@/src/components/motion/Reveal";
import { PortfolioGrid } from "@/src/components/portfolio/PortfolioGrid";
import { CTASection } from "@/src/components/sections/CTASection";
import { ButtonLink } from "@/src/components/ui/ButtonLink";
import { PanoeeTourEmbed } from "@/src/components/tour/PanoeeTourEmbed";
import { WhyChoose } from "@/src/components/sections/WhyChoose";
import { faqItems, whatsappUrl } from "@/src/data/site-config";
import { panoeeTours } from "@/src/data/projects";
import { faqJsonLd, JsonLd, organizationJsonLd, portfolioJsonLd } from "@/src/lib/seo";

const heroProofs: Array<{ label: string; Icon: ElementType }> = [
  { label: "Tour virtual 360", Icon: Compass },
  { label: "Ficha do Google", Icon: SealCheck },
  { label: "Google Maps", Icon: MapPinLine },
];

const trustItems: Array<{ label: string; Icon: ElementType }> = [
  { label: "Ambientes claros antes da visita", Icon: Eye },
  { label: "Link pronto para Google e WhatsApp", Icon: LinkIcon },
  { label: "Navegação leve no celular", Icon: Devices },
  { label: "Apresentação com padrão de marca", Icon: SealCheck },
];

const benefits: Array<{ title: string; text: string; Icon: ElementType }> = [
  {
    title: "Mais segurança antes do contato",
    text: "O cliente conhece o ambiente, entende o que vai encontrar e chega com menos dúvida sobre estrutura, acesso e experiência.",
    Icon: Eye,
  },
  {
    title: "Presença digital mais completa",
    text: "A empresa deixa de depender de fotos soltas e passa a ter uma ficha no Google mais completa, visual e fácil de confiar.",
    Icon: GlobeHemisphereWest,
  },
  {
    title: "Melhor percepção de valor",
    text: "Ambiente bem apresentado transmite cuidado, profissionalismo e estrutura. Isso pesa na decisão de compra, reserva ou visita.",
    Icon: ChartLineUp,
  },
  {
    title: "Material útil para a rotina comercial",
    text: "O link do tour pode ser enviado no WhatsApp, usado no atendimento e conectado à ficha do Google para mostrar o espaço com mais contexto.",
    Icon: ShareNetwork,
  },
  {
    title: "Menos explicação repetida",
    text: "Quando a pessoa já navegou pelo espaço, a conversa avança para agenda, disponibilidade, demonstração e próximo passo.",
    Icon: Clock,
  },
  {
    title: "Experiência consistente em qualquer setor",
    text: "O método funciona para restaurante, hotel, clínica, loja, escola, academia, empresa, turismo e imóveis quando o ambiente importa.",
    Icon: Buildings,
  },
];

const segments: Array<{ label: string; text: string; Icon: ElementType }> = [
  { label: "Restaurantes e bares", text: "Salão, fachada, clima, áreas de atendimento e diferenciais do ambiente.", Icon: ForkKnife },
  { label: "Hotéis e pousadas", text: "Quartos, recepção, área de lazer, piscina, restaurante e entorno.", Icon: Bed },
  { label: "Lojas e comércios", text: "Vitrine, circulação, setores, mix de produtos e presença local.", Icon: Storefront },
  { label: "Clínicas e consultórios", text: "Recepção, salas, estrutura, cuidado visual e sensação de confiança.", Icon: FirstAid },
  { label: "Academias e studios", text: "Equipamentos, salas, fluxo, vestiários e experiência de treino.", Icon: Barbell },
  { label: "Escolas e cursos", text: "Salas, espaços comuns, laboratórios e estrutura para famílias e alunos.", Icon: GraduationCap },
  { label: "Empresas e showrooms", text: "Sede, operação, showroom, bastidores e capacidade de atendimento.", Icon: OfficeChair },
  { label: "Turismo e imóveis", text: "Atrativos, empreendimentos, imóveis, áreas comuns e espaços de visitação.", Icon: HouseLine },
];

const processSteps = [
  { title: "Entendimento", text: "Conhecemos o negócio, o público e o objetivo da apresentação." },
  { title: "Planejamento", text: "Definimos quais ambientes, pontos e detalhes precisam fazer parte da experiência." },
  { title: "Captação", text: "Realizamos a produção em 360° com atenção à iluminação, organização e leitura do espaço." },
  { title: "Construção", text: "Montamos a navegação, organizamos os pontos de interesse e refinamos a experiência." },
  { title: "Entrega", text: "Você recebe o material pronto para utilizar nos canais definidos para o projeto." },
];

const clients = [
  { name: "Guded.Up", src: "/brand/guded-up-horizontal-transparent.png", variant: "wide" },
  { name: "Guded.Up 360", src: "/brand/guded-up-mark-transparent.png", variant: "mark" },
  { name: "Guded Marketing", src: "/brand/guded-up-horizontal-transparent.png", variant: "wide" },
  { name: "Guded Publicidade", src: "/brand/guded-up-symbol.jpeg", variant: "mark" },
  { name: "Guded.Up Imersivo", src: "/brand/guded-up-horizontal-transparent.png", variant: "wide" },
  { name: "Guded Presença Digital", src: "/brand/guded-up-mark-transparent.png", variant: "mark" },
];

const differentials: Array<{ label: string; text: string; Icon: ElementType }> = [
  {
    label: "Pensamento comercial antes da câmera",
    text: "A produção começa pelo que o visitante precisa entender, não apenas pelo que cabe em uma foto bonita.",
    Icon: Megaphone,
  },
  {
    label: "Navegação com ordem e propósito",
    text: "O tour precisa guiar a pessoa por entrada, áreas importantes, pontos de confiança e detalhes que influenciam decisão.",
    Icon: Path,
  },
  {
    label: "Visual limpo e compatível com a marca",
    text: "A entrega evita excesso de efeito e prioriza clareza, boa leitura e uma aparência profissional.",
    Icon: ImageSquare,
  },
  {
    label: "Uso simples no dia a dia",
    text: "O material funciona no atendimento, no WhatsApp, na ficha do Google, na recepção e na conversa com quem ainda está decidindo.",
    Icon: MapPinLine,
  },
];

export function HomeSections() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={portfolioJsonLd()} />
      <JsonLd data={faqJsonLd()} />

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy">
          <Reveal>
            <h1 id="hero-title">Seu negócio pode ser conhecido antes mesmo da primeira visita.</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              A Guded cria experiências digitais que permitem ao cliente conhecer seu espaço, entender sua estrutura e sentir a proposta do seu negócio antes de chegar até você.
            </p>
            <p>
              Tours 360°, presença no Google e apresentação digital pensados para tornar a experiência do cliente mais completa e a decisão, mais fácil.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="hero-proof-list" aria-label="Resumo da entrega">
              {heroProofs.map(({ label, Icon }) => (
                <span key={label}>
                  <Icon aria-hidden="true" size={16} weight="bold" />
                  {label}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="cta-row">
              <ButtonLink href="#sobre">Conhecer a Guded</ButtonLink>
              <ButtonLink href="#portfolio" variant="secondary">
                Ver experiências reais
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Image
          className="hero-brand-signal"
          src="/brand/guded-up-mark-transparent.png"
          alt=""
          width={420}
          height={420}
          aria-hidden="true"
          unoptimized
        />

        <Reveal className="hero-visual" delay={0.08}>
          <Image
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1900&q=84"
            alt="Ambiente comercial moderno preparado para receber clientes e ser apresentado digitalmente"
            fill
            priority
            sizes="(max-width: 1060px) 100vw, 58vw"
          />
        </Reveal>
      </section>

      <section className="trust-strip" aria-label="Valor prático para negócios">
        {trustItems.map(({ label, Icon }) => (
          <div key={label}>
            <Icon aria-hidden="true" size={21} weight="regular" />
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="clients-section clients-near-hero" aria-labelledby="clients-title">
        <div className="client-strip-copy">
          <span>Cases de sucesso</span>
          <h2 id="clients-title">Clientes que confiam no trabalho da Guded</h2>
        </div>
        <div className="client-logo-wall" aria-label="Logos de empresas que confiam na Guded">
          <div className="client-marquee">
            <div className="client-track">
              {[...clients, ...clients, ...clients].map(({ name, src, variant }, index) => (
                <span className={`client-logo client-logo-${variant}`} key={`${name}-${index}`}>
                  <Image
                    src={src}
                    alt={name}
                    width={variant === "wide" ? 260 : 96}
                    height={variant === "wide" ? 72 : 96}
                    unoptimized
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Reveal as="section" className="split-section intro-section" delay={0.04}>
        <div>
          <span className="eyebrow">EXPERIÊNCIA</span>
          <h2>Antes de visitar, o cliente já está formando uma opinião.</h2>
        </div>
        <div className="split-copy">
          <p>
            Hoje, a primeira experiência com uma empresa muitas vezes acontece pela tela. É no Google, no Maps, no site ou em um link enviado pelo WhatsApp que o cliente começa a conhecer o lugar.
          </p>
          <p>
            E quando a presença digital não consegue transmitir aquilo que o espaço realmente oferece, parte dessa experiência se perde. A Guded existe para mudar isso.
          </p>
          <p>
            Criamos uma apresentação digital que aproxima a experiência online da experiência real — permitindo que o cliente explore, entenda e conheça o seu negócio antes mesmo de chegar.
          </p>
          <ButtonLink href="#como-funciona" variant="dark">
            Ver como funciona
          </ButtonLink>
        </div>
      </Reveal>

      <section className="benefits-section">
        <div className="sticky-copy">
          <span className="eyebrow">O QUE FAZEMOS</span>
          <h2>Não entregamos apenas imagens. Criamos uma experiência.</h2>
          <p>
            Um tour 360° pode ser muito mais do que uma imagem panorâmica. Quando existe estratégia por trás da produção, o espaço passa a ser apresentado de forma organizada, intuitiva e alinhada ao que realmente importa para quem está conhecendo o negócio.
          </p>
          <div className="cta-row">
            <ButtonLink href="#como-funciona" variant="secondary">
              Ver como funciona
            </ButtonLink>
          </div>
        </div>
        <div className="benefit-list">
          {benefits.map(({ title, text, Icon }, index) => (
            <Reveal key={title} className="benefit-item benefit-card" delay={index * 0.03}>
              <Icon aria-hidden="true" size={22} weight="regular" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <WhyChoose />

      <section className="showcase-section showcase-priority" id="portfolio">
        <div className="section-heading">
          <span className="eyebrow">DEMONSTRAÇÃO</span>
          <h2>Veja o espaço. Explore. Entenda a experiência.</h2>
          <p>
            Não queremos apenas falar sobre o que fazemos. Queremos mostrar. Explore alguns dos projetos realizados pela Guded e veja como um espaço físico pode ganhar uma nova dimensão quando apresentado de forma interativa.
          </p>
          <ButtonLink href="#portfolio" variant="secondary">
            Ver experiências reais
          </ButtonLink>
        </div>
        <PortfolioGrid limit={3} />
      </section>

      <section className="interactive-section" id="tour-aberto">
        <div className="section-heading">
          <span className="eyebrow">Experiência interativa</span>
          <h2>O visitante explora o ambiente sem sair do site.</h2>
          <p>
            A navegação 360 permite observar detalhes, comparar ambientes e compartilhar o link com outras pessoas envolvidas na decisão.
          </p>
        </div>
        <PanoeeTourEmbed tours={panoeeTours.slice(0, 1)} label="Tours reais incorporados" />
        <div className="section-cta">
          <ButtonLink href="#demonstracao" variant="dark">
            Quero um tour assim
          </ButtonLink>
        </div>
      </section>

      <section className="audience-section" id="segmentos">
        <div className="section-heading">
          <span className="eyebrow">Segmentos atendidos</span>
          <h2>Para qualquer negócio em que o ambiente influencia confiança, visita ou compra.</h2>
          <p>
            A Guded não precisa limitar sua atuação a um nicho. A mesma lógica de apresentação visual funciona para empresas, turismo, comércio, serviços e imóveis quando o espaço físico faz parte do valor entregue.
          </p>
          <ButtonLink href="#demonstracao" variant="dark">
            Ver aplicação para meu setor
          </ButtonLink>
        </div>
        <div className="audience-grid segment-grid">
          {segments.map(({ label, text, Icon }, index) => (
            <Reveal as="article" key={label} className="audience-card" delay={index * 0.03}>
              <div className="audience-icon">
                <Icon aria-hidden="true" size={24} weight="regular" />
              </div>
              <h3>{label}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="process-section" id="como-funciona">
        <div className="section-heading">
          <span className="eyebrow">Como funciona</span>
          <h2>Um processo organizado para o material já nascer útil.</h2>
        </div>
        <ol className="process-timeline">
          {processSteps.map((step, index) => (
            <Reveal as="li" key={step.title} className="process-step" delay={index * 0.04}>
              <span>Etapa {index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
        <div className="section-cta">
          <ButtonLink href="#demonstracao" variant="dark">
            Começar com uma demonstração
          </ButtonLink>
        </div>
      </section>

      <section className="social-proof" id="sobre">
        <div className="section-heading">
          <span className="eyebrow">Diferenciais</span>
          <h2>O que separa uma visita virtual comum de uma presença digital bem construída.</h2>
          <p>
            A diferença está no critério: o que entra, em qual ordem, com que clareza e como o material será usado depois pela empresa.
          </p>
        </div>
        <div className="placeholder-grid differential-grid">
          {differentials.map(({ label, text, Icon }) => (
            <div key={label} className="placeholder-card">
              <Icon aria-hidden="true" size={20} weight="regular" />
              <span>{label}</span>
              <small>{text}</small>
            </div>
          ))}
        </div>
        <div className="section-cta">
          <ButtonLink href="#demonstracao" variant="dark">
            Melhorar minha ficha no Google
          </ButtonLink>
        </div>
      </section>

      <section className="comparison-section">
        <div className="section-heading">
          <span className="eyebrow">Na prática</span>
          <h2>Quando o ambiente aparece melhor, a conversa começa mais madura.</h2>
        </div>
        <div className="comparison-grid">
          <ComparisonColumn
            title="Antes"
            icon={<Stack aria-hidden="true" />}
            items={[
              "O cliente encontra algumas fotos.",
              "Precisa imaginar como é o espaço.",
              "Tem dúvidas sobre estrutura.",
              "Pergunta coisas que poderiam ser vistas antes.",
              "E muitas vezes chega ao contato ainda sem entender completamente o que a empresa oferece.",
            ]}
          />
          <ComparisonColumn
            title="Depois"
            icon={<Compass aria-hidden="true" />}
            items={[
              "O cliente pode explorar o ambiente.",
              "Entende melhor a estrutura.",
              "Conhece os principais espaços.",
              "Chega ao atendimento com mais contexto.",
              "A conversa pode avançar para o que realmente importa.",
            ]}
          />
        </div>
        <div className="section-cta">
          <ButtonLink href="#demonstracao" variant="dark">
            Pedir uma demonstração
          </ButtonLink>
        </div>
      </section>

      <section className="faq-section" id="faq">
        <div className="section-heading">
          <span className="eyebrow">FAQ</span>
          <h2>Perguntas comuns antes de contratar uma experiência 360.</h2>
        </div>
        <div className="faq-list">
          {faqItems.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="integration-band">
        <div>
          <Handshake aria-hidden="true" size={24} />
          <h2>Uma apresentação que continua útil depois da entrega.</h2>
        </div>
        <p>
          O tour pode fortalecer a ficha do Google, aparecer no atendimento por WhatsApp e dar ao cliente uma visão real do ambiente antes da visita.
        </p>
        <a href={whatsappUrl()} target="_blank" rel="noreferrer">
          Pedir demonstração <ArrowRight aria-hidden="true" size={17} />
        </a>
      </section>

      <CTASection />
    </>
  );
}

function ComparisonColumn({
  title,
  items,
  icon,
}: {
  title: string;
  items: string[];
  icon: ReactNode;
}) {
  return (
    <article className="comparison-column">
      <div className="comparison-title">
        {icon}
        <h3>{title}</h3>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
