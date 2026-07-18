import Link from "next/link";
import { Reveal } from "@/components/Reveal";

type InquiryCtaProps = {
  eyebrow?: string;
  title?: string;
  text?: string;
};

export function InquiryCta({
  eyebrow = "Hablemos de tu evento",
  title = "¿Tenés una fecha en mente?",
  text = "Contanos la idea y te ayudamos a encontrar el salón y el formato indicados.",
}: InquiryCtaProps) {
  return (
    <section className="inquiry-cta" aria-labelledby="inquiry-cta-title">
      <Reveal direction="fade"><p className="section-eyebrow section-eyebrow--light">{eyebrow}</p></Reveal>
      <Reveal direction="up" className="title-reveal" delay={70}><h2 id="inquiry-cta-title">{title}</h2></Reveal>
      <Reveal direction="up" delay={140}><p>{text}</p></Reveal>
      <Reveal direction="up" delay={210}>
        <Link className="button button--clay" href="/contacto">Contactanos <span aria-hidden="true">↗</span></Link>
      </Reveal>
    </section>
  );
}
