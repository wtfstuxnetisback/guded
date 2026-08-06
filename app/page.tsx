import type { Metadata } from "next";
import { HomeSections } from "@/src/components/sections/HomeSections";
import { siteConfig } from "@/src/data/site-config";

export const metadata: Metadata = {
  title: "Tour 360 e Google Maps para negócios",
  description:
    "Tour virtual 360 e otimização da ficha do Google para empresas mostrarem ambiente, estrutura e confiança antes da visita.",
  alternates: { canonical: "/" },
  keywords: [
    "tour virtual para imobiliária",
    "tour virtual 360 para imóveis",
    "visita virtual de imóveis",
    "tour virtual para comércio local",
    "tour virtual para restaurantes",
    "tour virtual para hotéis",
    "tour virtual para clínicas",
    "otimização ficha do Google",
    "Google Maps para negócios locais",
    "experiências imersivas para empresas",
    "tour 360 para restaurantes",
    "tour 360 para clínicas",
    "tour 360 Google Maps",
  ],
};

export default function Home() {
  return (
    <main id="conteudo">
      <HomeSections />
      <span className="sr-only">{siteConfig.valueProposition}</span>
    </main>
  );
}
