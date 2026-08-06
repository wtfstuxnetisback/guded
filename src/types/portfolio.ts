export type ProjectCategory =
  | "Comercio local"
  | "Turismo e lazer"
  | "Empreendimentos"
  | "Servicos"
  | "Institucional"
  | "Imoveis";

export type TourRoom = {
  id: string;
  name: string;
  image: string;
  note: string;
  hotspots: Array<{
    label: string;
    x: number;
    y: number;
    targetRoomId?: string;
  }>;
};

export type PortfolioProject = {
  slug: string;
  title: string;
  city: string;
  category: ProjectCategory;
  projectType: string;
  segment: string;
  coverImage: string;
  heroImage: string;
  description: string;
  summary: string;
  challenge: string;
  solution: string;
  services: string[];
  gallery: string[];
  tour: {
    label: string;
    embedUrl?: string;
    rooms: TourRoom[];
  };
  isDemo: boolean;
};

export type LeadPayload = {
  name: string;
  company: string;
  whatsapp: string;
  email: string;
  city: string;
  propertyCount: string;
  projectType: string;
  message: string;
};
