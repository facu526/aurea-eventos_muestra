import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import styles from "./EventContactCta.module.css";

type EventContactCtaProps = {
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
};

export function EventContactCta({
  eyebrow,
  title,
  description,
  detail,
  image,
  imageAlt,
  reverse = false,
}: EventContactCtaProps) {
  return (
    <section className={`${styles.section} ${reverse ? styles.reverse : ""}`} aria-labelledby="event-contact-title">
      <Reveal
        direction={reverse ? "right" : "left"}
        className={styles.mediaReveal}
      >
        <figure className={`image-frame ${styles.media}`}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            quality={85}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={styles.image}
          />
        </figure>
      </Reveal>

      <div className={styles.content}>
        <div className={styles.contentInner}>
          <Reveal direction="fade">
            <p className="section-eyebrow section-eyebrow--light">{eyebrow}</p>
          </Reveal>
          <Reveal direction="up" delay={50}>
            <h2 id="event-contact-title">{title}</h2>
          </Reveal>
          <Reveal direction="up" delay={100}>
            <p className={styles.description}>{description}</p>
          </Reveal>
          <Reveal direction="up" delay={140}>
            <p className={styles.detail}>{detail}</p>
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
