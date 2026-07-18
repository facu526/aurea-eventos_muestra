import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { salons } from "@/data/site";
import styles from "./salones.module.css";

export const metadata: Metadata = {
  title: "Salones para eventos en Canning",
  description:
    "Conocé Salón Áurea y Salón Jardín y elegí el espacio indicado para tu evento social o corporativo.",
};

const selectionCriteria = [
  "Cantidad de invitados",
  "Relación entre interior y parque",
  "Formato de la celebración",
] as const;

const sharedServices = [
  "Parque y sectores exteriores",
  "Coordinación dedicada",
  "Gastronomía personalizada",
  "Mobiliario y equipamiento base",
  "Estacionamiento privado",
  "Plan alternativo por clima",
] as const;

export default function SalonesPage() {
  return (
    <div className="site-shell internal-page">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Nuestros espacios"
          title="Dos salones. Dos formas de vivir el encuentro."
          titleLines={["Dos salones.", "Dos formas de\u00a0vivir el encuentro."]}
          description="Cada propuesta tiene una escala y una atmósfera propias, con el mismo parque, la misma atención y la libertad de imaginar un evento personal."
          image="/images/salon-aurea.webp"
          imageAlt="Interior del Salón Áurea preparado para una celebración"
        />

        <section className={styles.selectionSection} aria-labelledby="selection-title">
          <div className={`${styles.selectionGrid} section-shell`}>
            <div className={styles.selectionHeading}>
              <Reveal direction="fade">
                <p className="section-eyebrow">Elegir con claridad</p>
              </Reveal>
              <Reveal direction="up" delay={50}>
                <h2 id="selection-title">
                  El espacio indicado no depende solamente de la cantidad.
                </h2>
              </Reveal>
            </div>

            <div className={styles.selectionDetail}>
              <Reveal direction="up" delay={90}>
                <p>
                  También importa cómo querés recibir, qué momentos sucederán al aire
                  libre y qué ritmo imaginás para el encuentro. Cada página reúne la
                  información completa para comparar con calma.
                </p>
              </Reveal>
              <div className={styles.criteriaList} aria-label="Criterios para elegir un salón">
                {selectionCriteria.map((criterion, index) => (
                  <Reveal key={criterion} direction="up" delay={120 + index * 35}>
                    <span>{criterion}</span>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.proposalsSection} aria-labelledby="salon-index-title">
          <div className={`${styles.proposalsHeading} section-shell`}>
            <Reveal direction="up">
              <h2 id="salon-index-title">LAS DOS PROPUESTAS</h2>
            </Reveal>
          </div>

          <div className={`${styles.proposalsGrid} section-shell`}>
            {salons.map((salon, index) => (
              <Reveal key={salon.id} direction={index ? "right" : "left"} delay={index * 90}>
                <article className="salon-index-card">
                  <figure className="image-frame">
                    <Image
                      src={salon.image}
                      alt={salon.imageAlt}
                      fill
                      quality={85}
                      sizes="(max-width: 800px) 92vw, 46vw"
                    />
                  </figure>
                  <div className={styles.proposalContent}>
                    <p>{salon.capacity}</p>
                    <h2>{salon.name}</h2>
                    <p>{salon.description}</p>
                    <Link className="text-link text-link--light" href={salon.href}>
                      Ver capacidad, servicios y galería <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className={styles.commonSection} aria-labelledby="comparison-title">
          <div className={`${styles.commonHeading} section-shell`}>
            <Reveal direction="up">
              <h2 id="comparison-title">EN COMÚN</h2>
            </Reveal>
            <Reveal direction="up" delay={60}>
              <p>Servicios y comodidades presentes en ambos salones.</p>
            </Reveal>
          </div>
          <div className={`${styles.commonGrid} section-shell`}>
            {sharedServices.map((item, index) => (
              <Reveal key={item} direction="up" delay={index * 45}>
                <article className={styles.commonItem}>
                  <span aria-hidden="true" />
                  <p>{item}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className={styles.closingSection} aria-labelledby="salons-closing-title">
          <Reveal direction="fade" className={styles.closingMedia}>
            <Image
              src="/images/entorno-atardecer.webp"
              alt="Parque y salón de Áurea preparados al atardecer"
              fill
              quality={85}
              sizes="100vw"
              className={styles.closingImage}
            />
          </Reveal>
          <div className={styles.closingOverlay} />

          <div className={`${styles.closingContent} section-shell`}>
            <Reveal direction="fade">
              <p className="section-eyebrow section-eyebrow--light">Hablemos de tu evento</p>
            </Reveal>
            <Reveal direction="up" delay={50}>
              <h2 id="salons-closing-title">
                Vení a conocer el espacio que mejor acompaña tu idea.
              </h2>
            </Reveal>
            <Reveal direction="up" delay={100}>
              <p className={styles.closingText}>
                La mejor forma de elegir es estar acá. Coordinemos una visita y
                conversemos sobre tu evento.
              </p>
            </Reveal>
            <Reveal direction="up" delay={140}>
              <Link className={`button button--clay ${styles.closingButton}`} href="/contacto">
                Contactanos <span aria-hidden="true">↗</span>
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
