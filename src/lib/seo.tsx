import { faqItems, siteConfig } from "@/src/data/site-config";
import { portfolioProjects } from "@/src/data/projects";

export function absoluteUrl(path = "/") {
  try {
    return new URL(path, siteConfig.siteUrl).toString();
  } catch {
    return `https://guded.com.br${path.startsWith("/") ? path : `/${path}`}`;
  }
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    areaServed: "Brasil",
    serviceType: "Tour virtual 360 e otimização da ficha do Google para negócios",
    email: siteConfig.contact.email,
  };
}

export function portfolioJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Portfólio de experiências 360",
    itemListElement: portfolioProjects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: absoluteUrl(`/#portfolio`),
    })),
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
