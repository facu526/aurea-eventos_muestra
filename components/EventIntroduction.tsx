import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import styles from "./EventIntroduction.module.css";

type EventIntroductionProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  items: readonly string[];
  reverse?: boolean;
};

export function EventIntroduction({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  items,
  reverse = false,
}: EventIntroductionProps) {
  return (
    <section className={styles.section} aria-labelledby="event-introduction-title">
      <div className={`${styles.grid} ${reverse ? styles.reverse : ""} section-shell`}>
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
              sizes="(max-width: 900px) 92vw, 42vw"
            />
          </figure>
        </Reveal>

        <div className={styles.content}>
          <Reveal direction="fade">
            <p className="section-eyebrow">{eyebrow}</p>
          </Reveal>
          <Reveal direction="up" delay={50}>
            <h2 id="event-introduction-title">{title}</h2>
          </Reveal>
          <Reveal direction="up" delay={100}>
            <p className={styles.description}>{description}</p>
          </Reveal>

          <div className={styles.items} aria-label={`Formatos de ${eyebrow.toLowerCase()}`}>
            {items.map((item, index) => (
              <Reveal key={item} direction="up" delay={130 + index * 40}>
                <div className={styles.item}>
                  <span>{item}</span>
                  <i aria-hidden="true">→</i>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
