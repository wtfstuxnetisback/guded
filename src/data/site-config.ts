import type { MetadataRoute } from "next";

const defaultWhatsappText = encodeURIComponent(
  "Olá, quero pedir uma demonstração 360 no ambiente da minha empresa.",
);

export const siteConfig = {
  name: "Guded.Up",
  legalName: "Guded.Up Marketing & Publicidade",
  tagline: "Tour 360 e ficha do Google otimizada",
  description:
    "A Guded.Up cria tours virtuais 360 e otimiza a ficha do Google para empresas que precisam mostrar seus espaços com mais clareza, confiança e presença local.",
  valueProposition:
    "Tour 360 e otimização da ficha do Google para restaurantes, hotéis, comércios, clínicas, escolas, empresas, turismo e imóveis quando o ambiente precisa ser visto antes da visita.",
  primaryColor: "#0a3f91",
  accentColor: "#32d4d2",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://guded-up.castrokayc-tech.chatgpt.site",
  contact: {
    // EDITABLE_PLACEHOLDER: substitua pelo número oficial da Guded.Up no formato DDI+DDD+número, sem sinais.
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    // EDITABLE_PLACEHOLDER: substitua pelo e-mail comercial oficial da Guded.Up.
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contato@guded.com.br",
    city: "Brasil",
    address: "Endereço comercial a configurar",
  },
  social: {
    instagram: "",
    linkedin: "",
  },
  navigation: [
    { label: "Início", href: "#inicio" },
    { label: "Portfólio", href: "#portfolio" },
    { label: "Tour aberto", href: "#tour-aberto" },
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Contato", href: "#demonstracao" },
  ],
};

export function whatsappUrl(message = defaultWhatsappText) {
  const number = siteConfig.contact.whatsappNumber.trim();
  return number
    ? `https://wa.me/${number}?text=${message}`
    : `https://wa.me/?text=${message}`;
}

export const manifest: MetadataRoute.Manifest = {
  name: "Guded.Up - Experiências imersivas para negócios",
  short_name: "Guded.Up",
  description: siteConfig.description,
  start_url: "/",
  display: "standalone",
  background_color: "#f4f8fb",
  theme_color: siteConfig.primaryColor,
  icons: [
    {
      src: "/brand/guded-up-symbol.jpeg",
      sizes: "any",
      type: "image/jpeg",
    },
  ],
};

export const faqItems = [
  {
    question: "Onde o tour pode ser usado?",
    answer:
      "O link pode entrar na ficha do Google, no Google Maps, no WhatsApp, no atendimento comercial e nos canais onde a empresa conversa com clientes. A ideia é tornar o espaço fácil de conhecer antes da visita.",
  },
  {
    question: "Preciso ter site para usar a experiência 360?",
    answer:
      "Não obrigatoriamente. O tour pode ser enviado por link direto, conectado à ficha do Google, usado no Google Maps e compartilhado pelo WhatsApp.",
  },
  {
    question: "Como funciona a demonstração no meu ambiente?",
    answer:
      "A Guded vai até o local, capta as imagens 360, organiza os ambientes e monta uma apresentação profissional da empresa para usar no Google, no Google Maps e no atendimento.",
  },
];
