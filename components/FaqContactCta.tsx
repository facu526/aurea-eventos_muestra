import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import styles from "./FaqContactCta.module.css";

export function FaqContactCta() {
  return (
    <section className={styles.section} aria-labelledby="faq-contact-title">
      <Reveal direction="left" className={styles.mediaReveal}>
        <figure className={`image-frame ${styles.media}`}>
          <Image
            src="/images/aurea-intro-detail.webp"
            alt="Mesa elegante preparada con flores blancas para una celebración"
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
            <p className="section-eyebrow section-eyebrow--light">¿QUEDÓ ALGUNA DUDA?</p>
          </Reveal>
          <Reveal direction="up" delay={50}>
            <h2 id="faq-contact-title">Conversemos sobre tu evento.</h2>
          </Reveal>
          <Reveal direction="up" delay={100}>
            <p className={styles.description}>
              Cada celebración tiene sus particularidades. Contanos qué estás imaginando
              y te orientamos sobre los espacios, las fechas y el formato más conveniente.
            </p>
          </Reveal>
          <Reveal direction="up" delay={140}>
            <p className={styles.detail}>Atención personalizada y visitas coordinadas.</p>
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
