import type { PortfolioProject } from "@/src/types/portfolio";

const roomSet = [
  {
    id: "living",
    name: "Área social",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=82",
    note: "Ambiente principal para mostrar fluxo, amplitude e relação com cozinha e varanda.",
    hotspots: [
      { label: "Conexão com a varanda", x: 74, y: 42, targetRoomId: "balcony" },
      { label: "Fluxo para a cozinha", x: 43, y: 50, targetRoomId: "kitchen" },
      { label: "Acabamento em destaque", x: 55, y: 68 },
    ],
  },
  {
    id: "kitchen",
    name: "Cozinha",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=82",
    note: "Ponto pensado para mostrar funcionalidade, circulação e integração com a área social.",
    hotspots: [
      { label: "Voltar à área social", x: 28, y: 58, targetRoomId: "living" },
      { label: "Ver suíte", x: 68, y: 38, targetRoomId: "suite" },
    ],
  },
  {
    id: "suite",
    name: "Suíte",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=82",
    note: "Exemplo de navegação para áreas íntimas, com foco em conforto e proporção.",
    hotspots: [
      { label: "Voltar à cozinha", x: 30, y: 44, targetRoomId: "kitchen" },
      { label: "Ver varanda", x: 70, y: 54, targetRoomId: "balcony" },
    ],
  },
  {
    id: "balcony",
    name: "Varanda",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=82",
    note: "Área externa com leitura de vista, insolação e relação com o ambiente social.",
    hotspots: [
      { label: "Voltar à área social", x: 32, y: 48, targetRoomId: "living" },
      { label: "Detalhe da vista", x: 72, y: 35 },
    ],
  },
];

export const panoeeTours = [
  {
    id: "frango-e-fritas",
    title: "Frango e Fritas",
    embedUrl: "https://tour.panoee.net/iframe/6a441175515c2241f6c64696",
    note: "Exemplo de tour comercial incorporado à página para o visitante conhecer o ambiente antes de ir ao local.",
  },
  {
    id: "catamara",
    title: "Catamarã",
    embedUrl: "https://tour.panoee.net/iframe/6a3b0a179b7fcc7f99bb9c93",
    note: "Experiência imersiva para apresentar estrutura, circulação e sensação do espaço em poucos cliques.",
  },
  {
    id: "estimada-beira-mar",
    title: "Estimada Beira Mar",
    embedUrl: "https://tour.panoee.net/iframe/6a338c93d0e5abc2b601e6d9",
    note: "Tour pronto para apoiar presença digital e atendimento, com carregamento direto no próprio portfólio.",
  },
] as const;

// CONTENT_NOTE: projetos de exemplo mantêm a estrutura de portfólio até os cases reais entrarem.
export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "frango-e-fritas",
    title: "Frango e Fritas",
    city: "Tour real",
    category: "Comercio local",
    projectType: "Tour 360 para comércio local",
    segment: "Restaurantes e atendimento presencial",
    coverImage:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=82",
    heroImage:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=2000&q=82",
    description:
      "Tour 360 para o cliente conhecer salão, acesso e atmosfera antes de ir ao local.",
    summary:
      "Um exemplo real de experiência 360 para negócio local, com navegação direta dentro da página.",
    challenge:
      "Dar ao visitante uma leitura rápida do ambiente sem jogar a pessoa para outra plataforma.",
    solution:
      "Tour incorporado em modal, com apresentação limpa e navegação integrada ao portfólio.",
    services: ["Tour 360", "Vitrine digital", "Link compartilhável", "Integração no site"],
    gallery: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80",
    ],
    tour: { label: "Tour real incorporado", embedUrl: panoeeTours[0].embedUrl, rooms: [] },
    isDemo: false,
  },
  {
    slug: "catamara",
    title: "Catamarã",
    city: "Tour real",
    category: "Turismo e lazer",
    projectType: "Experiência imersiva",
    segment: "Espaços especiais e visitação",
    coverImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=82",
    heroImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=82",
    description:
      "Apresentação imersiva para um espaço onde a sensação de presença faz parte da decisão.",
    summary:
      "Tour real incorporado para o visitante explorar o ambiente sem sair da página e avançar com mais contexto.",
    challenge:
      "Fazer o visitante perceber ambiente, circulação e contexto sem abrir uma nova aba.",
    solution:
      "Tour Panoee dentro da página, com acesso direto, seleção simples e estrutura visual alinhada à marca.",
    services: ["Tour 360", "Organização visual", "Navegação responsiva", "Link de apresentação"],
    gallery: [
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
    ],
    tour: { label: "Tour real incorporado", embedUrl: panoeeTours[1].embedUrl, rooms: [] },
    isDemo: false,
  },
  {
    slug: "estimada-beira-mar",
    title: "Estimada Beira Mar",
    city: "Tour real",
    category: "Empreendimentos",
    projectType: "Tour 360 incorporado",
    segment: "Empreendimentos e espaços de alto valor",
    coverImage:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1400&q=82",
    heroImage:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=2000&q=82",
    description:
      "Tour incorporado para mostrar ambiente, localização percebida e navegação sem fricção.",
    summary:
      "Exemplo real de tour 360 para apresentar um espaço de alto valor com mais contexto antes da visita.",
    challenge:
      "Dar ao visitante uma leitura mais completa do espaço antes da visita ou da conversa comercial.",
    solution:
      "Tour integrado ao portfólio, com carregamento direto e apoio visual da página.",
    services: ["Tour incorporado", "Página de apresentação", "Material visual", "Uso em site e WhatsApp"],
    gallery: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
    ],
    tour: { label: "Tour real incorporado", embedUrl: panoeeTours[2].embedUrl, rooms: [] },
    isDemo: false,
  },
  {
    slug: "apartamento-serra-luz",
    title: "Apartamento Serra Luz",
    city: "Belo Horizonte, MG",
    category: "Imoveis",
    projectType: "Tour 360 residencial",
    segment: "Imóveis prontos",
    coverImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=82",
    heroImage:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2000&q=82",
    description:
      "Apresentação residencial focada em planta, circulação e percepção de acabamento para decisão antes da visita.",
    summary:
      "Apresentação de imóvel pronto, com navegação clara por ambientes e leitura da área social.",
    challenge:
      "Fazer o interessado entender a relação entre sala, cozinha, varanda e suíte sem depender de explicações repetidas.",
    solution:
      "Roteiro por ambientes conectados, pontos discretos de navegação e entrega pronta para envio em atendimento comercial.",
    services: ["Roteiro de captação", "Captação 360", "Organização da navegação", "Link para atendimento"],
    gallery: [
      "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80",
    ],
    tour: { label: "Tour de apresentação", rooms: roomSet },
    isDemo: true,
  },
  {
    slug: "casa-jardim-botanico",
    title: "Casa Jardim Botânico",
    city: "Curitiba, PR",
    category: "Imoveis",
    projectType: "Tour 360 + galeria",
    segment: "Corretores especializados",
    coverImage:
      "https://images.unsplash.com/photo-1600607688066-890987f18a86?auto=format&fit=crop&w=1400&q=82",
    heroImage:
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=2000&q=82",
    description:
      "Formato pensado para imóveis de alto valor, onde cada detalhe precisa sustentar percepção de exclusividade.",
    summary:
      "Apresentação para residência ampla, com foco em áreas de convivência, acabamento e fluxo.",
    challenge:
      "Transmitir amplitude e sofisticação sem deixar a experiência pesada, confusa ou dependente de muitas fotos.",
    solution:
      "Captação por zonas, navegação limpa e galeria de apoio para apresentar o imóvel com ritmo editorial.",
    services: ["Direção de captação", "Tour 360", "Galeria editorial", "Página individual"],
    gallery: [
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1200&q=80",
    ],
    tour: { label: "Tour de apresentação", rooms: roomSet },
    isDemo: true,
  },
  {
    slug: "corporativo-vista-park",
    title: "Corporativo Vista Park",
    city: "São Paulo, SP",
    category: "Institucional",
    projectType: "Tour 360 comercial",
    segment: "Administradoras de imóveis",
    coverImage:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=82",
    heroImage:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=82",
    description:
      "Estrutura para salas, lajes e imóveis corporativos que precisam mostrar escala, layout e potencial de ocupação.",
    summary:
      "Apresentação para recepção, áreas abertas e salas de reunião com leitura comercial do espaço.",
    challenge:
      "Ajudar o visitante a entender metragem útil, divisões e possibilidades de uso antes de solicitar uma visita.",
    solution:
      "Navegação por áreas funcionais, pontos de orientação e textos curtos para apoiar análise de empresas e investidores.",
    services: ["Mapeamento de ambientes", "Captação 360", "Hotspots objetivos", "Entrega para site e WhatsApp"],
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366858526-0766cadbe8fa?auto=format&fit=crop&w=1200&q=80",
    ],
    tour: { label: "Tour de apresentação", rooms: roomSet },
    isDemo: true,
  },
  {
    slug: "lancamento-orla-norte",
    title: "Lançamento Orla Norte",
    city: "Florianópolis, SC",
    category: "Empreendimentos",
    projectType: "Tour para lançamento",
    segment: "Incorporadoras",
    coverImage:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=82",
    heroImage:
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=2000&q=82",
    description:
      "Modelo para incorporadoras apresentarem decorados, áreas comuns e unidades com mais presença digital.",
    summary:
      "Apresentação para empreendimento, pensada para visitação, stand de vendas e acompanhamento comercial.",
    challenge:
      "Unificar ambientes, diferenciais do projeto e visita remota em uma apresentação que não pareça improvisada.",
    solution:
      "Navegação por ambientes, destaques contextuais e estrutura pronta para receber o tour definitivo do empreendimento.",
    services: ["Planejamento de roteiro", "Tour 360", "Galeria de apoio", "Material de compartilhamento"],
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1200&q=80",
    ],
    tour: { label: "Tour de apresentação", rooms: roomSet },
    isDemo: true,
  },
];

export const projectFilters = [
  "Comercio local",
  "Turismo e lazer",
  "Empreendimentos",
  "Servicos",
  "Institucional",
  "Imoveis",
] as const;

export function getProjectBySlug(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}
