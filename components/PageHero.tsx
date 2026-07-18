import Image from "next/image";
import { Reveal } from "@/components/Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  titleLines?: readonly string[];
  description: string;
  image: string;
  imageAlt: string;
};

export function PageHero({
  eyebrow,
  title,
  titleLines,
  description,
  image,
  imageAlt,
}: PageHeroProps) {
  const hasTitleLines = Boolean(titleLines?.length);

  return (
    <section
      className={`page-hero${hasTitleLines ? " page-hero--lined" : ""}`}
      aria-labelledby="page-hero-title"
    >
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" quality={90} className="page-hero-image" />
      <div className="page-hero-overlay" />
      <div className="page-hero-content">
        <Reveal direction="fade"><p className="section-eyebrow section-eyebrow--light">{eyebrow}</p></Reveal>
        <Reveal
          direction={hasTitleLines ? "fade" : "up"}
          className={hasTitleLines ? "page-hero-title-reveal" : "title-reveal"}
          delay={80}
        >
          <h1
            id="page-hero-title"
            className={hasTitleLines ? "page-hero-title--lines" : undefined}
          >
            {titleLines?.map((line, index) => (
              <span key={line}>
                {line}
                {index < titleLines.length - 1 ? " " : null}
              </span>
            )) ?? title}
          </h1>
        </Reveal>
        <Reveal direction="up" delay={180}><p>{description}</p></Reveal>
      </div>
    </section>
  );
}
