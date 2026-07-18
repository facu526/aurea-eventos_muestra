import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { salons } from "@/data/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conocé la propuesta, el entorno y la forma de acompañar cada celebración en Áurea Eventos, Canning.",
};

const pillars = [
  {
    title: "Entorno",
    text: "El parque, el agua y la vegetación forman parte de cada celebración y acompañan el evento desde la llegada hasta la noche.",
    image: "/images/entorno-lago.webp",
    alt: "Lago y árboles del parque de Áurea",
  },
  {
    title: "Flexibilidad",
    text: "Los espacios pueden adoptar distintas distribuciones, capacidades y estilos según el tipo de encuentro.",
    image: "/images/salon-aurea.webp",
    alt: "Interior flexible del Salón Áurea preparado para una celebración",
  },
  {
    title: "Acompañamiento",
    text: "Un equipo cercano ayuda a ordenar cada decisión para que los anfitriones puedan vivir el evento con tranquilidad.",
    image: "/images/aurea-intro-detail.webp",
    alt: "Mesa preparada con atención a cada detalle",
  },
] as const;

export default function NosotrosPage() {
  return (
    <div className="site-shell internal-page about-page">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Áurea Eventos"
          title="Nosotros"
          description="Creamos un lugar donde la naturaleza, la arquitectura y una atención cercana se encuentran para darle identidad a cada celebración."
          image="/images/entorno-atardecer.webp"
          imageAlt="Pabellón de Áurea Eventos iluminado al atardecer"
        />

        <section className="about-intro section-pad" aria-labelledby="about-intro-title">
          <div className="about-intro-grid section-shell">
            <div className="about-intro-content">
              <Reveal direction="fade" className="about-intro-eyebrow">
                <p className="section-eyebrow">Qué representa Áurea</p>
              </Reveal>
              <Reveal direction="fade" className="about-intro-title-reveal" delay={50}>
                <h2 id="about-intro-title" className="about-intro-title">
                  <span>Un marco cuidado</span>
                  <span>para que cada historia</span>
                  <span>tenga su propia forma.</span>
                </h2>
              </Reveal>
              <div className="about-intro-copy">
                <Reveal direction="up" delay={140}>
                  <p>
                    Áurea es un espacio para eventos en Canning pensado desde la
                    hospitalidad. Reunimos dos salones, un parque amplio y un equipo que
                    entiende que ningún encuentro se vive de la misma manera.
                  </p>
                </Reveal>
                <Reveal direction="up" delay={160}>
                  <p>
                    Por eso no partimos de una fórmula cerrada. Escuchamos, proponemos y
                    organizamos cada decisión para que el lugar acompañe la identidad, la
                    escala y el ritmo de quienes celebran.
                  </p>
                </Reveal>
              </div>
            </div>
            <Reveal direction="up" delay={180} className="about-intro-media">
              <figure className="image-frame">
                <Image
                  src="/images/experiencia-interior.webp"
                  alt="Salón de Áurea preparado para una celebración nocturna"
                  fill
                  quality={85}
                  sizes="(max-width: 900px) 92vw, 42vw"
                />
              </figure>
            </Reveal>
          </div>
        </section>

        <section className="about-feature about-feature--petrol section-pad" aria-labelledby="nature-title">
          <div className="about-feature-grid section-shell">
            <Reveal direction="left" className="about-feature-media">
              <figure className="image-frame">
                <Image
                  src="/images/aurea-intro-main.webp"
                  alt="Arquitectura contemporánea de Áurea entre árboles"
                  fill
                  quality={85}
                  sizes="(max-width: 800px) 92vw, 48vw"
                />
              </figure>
            </Reveal>
            <Reveal direction="right" className="about-feature-copy" delay={90}>
              <div>
                <p className="section-eyebrow section-eyebrow--light">
                  Naturaleza y arquitectura
                </p>
                <h2 id="nature-title">El paisaje entra. La arquitectura lo acompaña.</h2>
                <p>
                  Los salones se relacionan con el parque a través de visuales abiertas,
                  galerías y transiciones simples entre interior y exterior. La luz, el
                  verde y el paso de las horas forman parte real de la experiencia.
                </p>
                <p>
                  Esa integración permite que una ceremonia, una recepción o una pausa
                  al aire libre sucedan de manera natural, sin sentirse como escenas
                  aisladas.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="about-feature about-feature--reverse section-pad" aria-labelledby="support-title">
          <div className="about-feature-grid section-shell">
            <Reveal direction="left" className="about-feature-copy" delay={80}>
              <div>
                <p className="section-eyebrow">Acompañamiento</p>
                <h2 id="support-title">Organizar con claridad también es cuidar.</h2>
                <p>
                  Acompañamos desde la primera conversación para transformar ideas en
                  decisiones concretas. Ordenamos espacios, tiempos, servicios y equipos
                  para que todo tenga una dirección común.
                </p>
                <p>
                  La presencia es cercana, pero la operación es precisa: anticipamos
                  necesidades, coordinamos a quienes participan y sostenemos el ritmo del
                  evento para que los anfitriones puedan estar presentes.
                </p>
              </div>
            </Reveal>
            <Reveal direction="right" className="about-feature-media">
              <figure className="image-frame">
                <Image
                  src="/images/entorno-luces.webp"
                  alt="Celebración organizada al aire libre bajo una pérgola"
                  fill
                  quality={85}
                  sizes="(max-width: 800px) 92vw, 48vw"
                />
              </figure>
            </Reveal>
          </div>
        </section>

        <section className="about-pillars section-pad" aria-labelledby="pillars-title">
          <div className="about-pillars-heading section-shell">
            <Reveal direction="fade">
              <p id="pillars-title" className="section-eyebrow">Tres pilares</p>
            </Reveal>
            <Reveal direction="up" delay={70}>
              <p>
                Cada decisión parte de esos tres elementos: un lugar conectado con la
                naturaleza, espacios capaces de adaptarse y un equipo que acompaña todo
                el proceso.
              </p>
            </Reveal>
          </div>

          <div className="about-pillars-grid section-shell">
            {pillars.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                direction="up"
                delay={index * 70}
              >
                <article className="about-pillar-card">
                  <figure className="image-frame">
                    <Image
                      src={pillar.image}
                      alt={pillar.alt}
                      fill
                      quality={85}
                      sizes="(max-width: 700px) 92vw, 31vw"
                    />
                  </figure>
                  <div className="about-pillar-copy">
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="about-salons-cta section-pad" aria-labelledby="about-salons-title">
          <div className="about-salons-heading section-shell">
            <div>
              <Reveal direction="fade">
                <p className="section-eyebrow">Dos propuestas</p>
              </Reveal>
              <Reveal direction="up" delay={50}>
                <h2 id="about-salons-title">
                  Dos espacios para celebrar de maneras diferentes.
                </h2>
              </Reveal>
            </div>
            <Reveal direction="up" delay={100}>
              <p>
                Cada espacio tiene su propia escala y atmósfera, pero ambos comparten
                el parque, la arquitectura y la misma forma de acompañar.
              </p>
            </Reveal>
          </div>

          <div className="about-salons-grid section-shell">
            {salons.map((salon, index) => (
              <Reveal
                key={salon.id}
                direction="up"
                delay={index * 90}
              >
                <article className="about-salon-card">
                  <figure className="image-frame">
                    <Image
                      src={salon.image}
                      alt={salon.imageAlt}
                      fill
                      quality={85}
                      sizes="(max-width: 700px) 92vw, 44vw"
                    />
                  </figure>
                  <div className="about-salon-card-copy">
                    <p className="about-salon-capacity">{salon.capacity}</p>
                    <h3>{salon.name}</h3>
                    <p>{salon.description}</p>
                    <Link className="text-link" href={salon.href}>
                      Conocer el salón <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="about-salons-all section-shell">
            <Reveal direction="fade" delay={120}>
              <Link className="button button--clay" href="/salones">
                Conocé nuestros salones <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
