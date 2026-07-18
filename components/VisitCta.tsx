import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import styles from "./VisitCta.module.css";

type VisitCtaProps = {
  image: string;
  imageAlt: string;
  salonName: string;
  imagePosition?: string;
};

export function VisitCta({
  image,
  imageAlt,
  salonName,
  imagePosition = "center",
}: VisitCtaProps) {
  return (
    <section className={styles.section} aria-labelledby="visit-cta-title">
      <Reveal direction="fade" className={styles.mediaReveal}>
        <figure className={`image-frame ${styles.media}`}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            quality={85}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={styles.image}
            style={{ objectPosition: imagePosition }}
          />
          <figcaption>{salonName}</figcaption>
        </figure>
      </Reveal>

      <div className={styles.content}>
        <div className={styles.contentInner}>
          <Reveal direction="fade">
            <p className="section-eyebrow section-eyebrow--light">
              COORDINEMOS UNA VISITA
            </p>
          </Reveal>
          <Reveal direction="up" delay={50}>
            <h2 id="visit-cta-title">Conocé el salón en persona.</h2>
          </Reveal>
          <Reveal direction="up" delay={100}>
            <p className={styles.text}>
              Contanos la fecha, el formato y la cantidad estimada de invitados.
              Preparamos una visita para que puedas recorrer el espacio y conversar
              cada detalle.
            </p>
          </Reveal>

          <Reveal direction="up" delay={140}>
            <div className={styles.details}>
              <span>Visitas coordinadas</span>
              <span>Canning, Buenos Aires</span>
            </div>
          </Reveal>

          <Reveal direction="up" delay={180}>
            <Link className={`button button--clay ${styles.button}`} href="/contacto">
              Contactanos <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
