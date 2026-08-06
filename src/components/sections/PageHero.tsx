import Image from "next/image";
import { ButtonLink } from "@/src/components/ui/ButtonLink";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  ctaLabel,
  ctaHref,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {ctaLabel && ctaHref ? <ButtonLink href={ctaHref}>{ctaLabel}</ButtonLink> : null}
      </div>
      <figure className="page-hero-image">
        <Image src={image} alt="" fill priority sizes="(max-width: 1060px) 100vw, 50vw" />
      </figure>
    </section>
  );
}
