import Image from "next/image";
import Link from "next/link";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { environmentImages, experienceYears, salons } from "@/data/site";

export default function Home() {
  return (
    <div id="inicio" className="site-shell">
      <SiteHeader />

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-media">
            <Image
              src="/images/aurea-salon-hero.webp"
              alt="Salón contemporáneo de Áurea Eventos rodeado de parque al atardecer"
              fill
              priority
              quality={90}
              sizes="(max-width: 1180px) 100vw, 57vw"
              className="hero-image"
            />
            <div className="hero-image-shade" />
          </div>

          <div className="hero-copy">
            <Reveal direction="fade">
              <p className="hero-location">Canning · Buenos Aires</p>
            </Reveal>
            <Reveal direction="up" className="hero-title-reveal" delay={60}>
              <h1 id="hero-title">
                <span className="hero-title-line">Hay momentos</span>
                <span className="hero-title-line">que necesitan</span>
                <span className="hero-title-line">su propio lugar.</span>
              </h1>
            </Reveal>
            <Reveal direction="up" delay={130}>
              <p className="hero-subtitle">
                Dos salones, un parque que transforma cada encuentro y un equipo
                presente para crear celebraciones con identidad.
              </p>
            </Reveal>
            <Reveal direction="fade" delay={190}>
              <div className="hero-actions">
                <Link className="text-link text-link--light" href="/salones">
                  Explorar los salones <span aria-hidden="true">→</span>
                </Link>
              </div>
            </Reveal>
          </div>

        </section>

        <section className="home-about section-pad" aria-labelledby="home-about-title">
          <div className="home-about-grid section-shell">
            <div className="home-about-copy">
              <Reveal direction="fade">
                <p className="section-eyebrow">Nosotros</p>
              </Reveal>
              <Reveal direction="fade" className="home-about-title-reveal" delay={60}>
                <h2 id="home-about-title" className="home-about-title">
                  <span>Creamos espacios para</span>
                  <span>celebrar historias propias.</span>
                </h2>
              </Reveal>
              <Reveal direction="up" delay={130}>
                <p className="home-about-lead">
                  Áurea es un espacio para eventos en Canning donde la arquitectura
                  contemporánea se integra con un entorno natural. Cada celebración se
                  piensa de manera personalizada, respetando la identidad y el ritmo de
                  quienes la protagonizan.
                </p>
              </Reveal>
              <Reveal direction="up" delay={190}>
                <p className="home-about-text">
                  Más que ofrecer un salón, buscamos acompañar cada encuentro desde la
                  primera idea hasta el momento de celebrarlo.
                </p>
              </Reveal>

              <Reveal direction="fade" className="home-about-link-reveal" delay={250}>
                <Link className="text-link home-about-link" href="/nosotros">
                  Conocé nuestra historia <span aria-hidden="true">→</span>
                </Link>
              </Reveal>
            </div>

            <div className="home-about-gallery">
              <Reveal direction="left" className="home-about-main-reveal">
                <figure className="image-frame home-about-main">
                  <Image
                    src="/images/aurea-intro-main.webp"
                    alt="Arquitectura contemporánea de Áurea integrada al parque"
                    fill
                    quality={90}
                    sizes="(max-width: 650px) 100vw, (max-width: 900px) 64vw, 42vw"
                  />
                </figure>
              </Reveal>

              <Reveal direction="up" className="home-about-secondary-reveal" delay={150}>
                <figure className="image-frame home-about-secondary">
                  <Image
                    src="/images/entorno-lago.webp"
                    alt="Lago y arboleda del entorno de Áurea"
                    fill
                    quality={85}
                    sizes="(max-width: 650px) 50vw, (max-width: 900px) 30vw, 18vw"
                  />
                </figure>
              </Reveal>

              <Reveal direction="up" className="home-about-secondary-reveal" delay={230}>
                <figure className="image-frame home-about-secondary">
                  <Image
                    src="/images/entorno-luces.webp"
                    alt="Celebración al aire libre bajo una pérgola"
                    fill
                    quality={85}
                    sizes="(max-width: 650px) 50vw, (max-width: 900px) 30vw, 18vw"
                  />
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="experience-stats" aria-labelledby="experience-stats-title">
          <Reveal direction="fade" className="experience-stats-media">
            <Image
              src="/images/experiencia-interior.webp"
              alt="Salón preparado durante una celebración nocturna"
              fill
              quality={90}
              sizes="100vw"
            />
          </Reveal>
          <div className="experience-stats-overlay" />

          <div className="experience-stats-inner section-shell">
            <div className="experience-stats-primary">
              <Reveal direction="up">
                <p className="experience-primary-number">
                  <AnimatedCounter value={experienceYears} duration={1350} />
                  <span>años</span>
                </p>
              </Reveal>
              <Reveal direction="fade" delay={90}>
                <h2 id="experience-stats-title">Acompañando celebraciones</h2>
              </Reveal>
            </div>

            <div className="experience-stats-secondary">
              <Reveal direction="up" delay={150}>
                <div aria-label="2 salones">
                  <AnimatedCounter value={2} duration={1050} />
                  <p>salones</p>
                </div>
              </Reveal>
              <Reveal direction="up" delay={220}>
                <div aria-label="Hasta 400 invitados">
                  <span className="experience-data-prefix">Hasta</span>
                  <AnimatedCounter value={400} duration={1450} />
                  <p>invitados</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="salons-preview section-pad" aria-labelledby="salons-title">
          <div className="salons-preview-heading section-shell">
            <div>
              <Reveal direction="fade">
                <p className="section-eyebrow">Dos formas de celebrar</p>
              </Reveal>
              <Reveal direction="fade" className="section-title-reveal" delay={40}>
                <h2 id="salons-title" className="editorial-section-title">
                  <span>Dos salones, dos maneras{" "}</span>
                  <span>de&nbsp;hacer cada evento propio.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal direction="up" delay={100}>
              <p>
                Diferentes escalas y atmósferas, con el mismo entorno y un equipo
                presente en cada decisión.
              </p>
            </Reveal>
          </div>

          <div className="salon-preview-grid section-shell">
            {salons.map((salon, index) => (
              <Reveal key={salon.id} direction={index ? "right" : "left"} delay={index * 90}>
                <article className="salon-preview-card">
                  <figure className="image-frame">
                    <Image
                      src={salon.image}
                      alt={salon.imageAlt}
                      fill
                      quality={85}
                      sizes="(max-width: 800px) 92vw, 46vw"
                    />
                    <span>{salon.number}</span>
                  </figure>
                  <div>
                    <p>{salon.capacity}</p>
                    <h3>{salon.name}</h3>
                    <p>{salon.idealFor}</p>
                    <Link className="text-link" href={salon.href}>
                      Conocer el salón <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="event-paths" aria-label="Tipos de eventos">
          <article className="event-path event-path--social">
            <Image
              src="/images/entorno-luces.webp"
              alt="Celebración social al aire libre bajo una pérgola"
              fill
              quality={85}
              sizes="(max-width: 800px) 100vw, 50vw"
            />
            <div className="event-path-overlay" />
            <Reveal direction="up" className="event-path-content">
              <p>Celebraciones personales</p>
              <h2>Eventos sociales</h2>
              <span>Casamientos · Cumpleaños · Aniversarios</span>
              <Link className="text-link text-link--light" href="/eventos-sociales">
                Descubrir propuestas <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </article>
          <article className="event-path event-path--corporate">
            <Image
              src="/images/experiencia-interior.webp"
              alt="Interior preparado para un encuentro corporativo"
              fill
              quality={85}
              sizes="(max-width: 800px) 100vw, 50vw"
            />
            <div className="event-path-overlay" />
            <Reveal direction="fade" className="event-path-content" delay={90}>
              <p>Encuentros con propósito</p>
              <h2>Eventos corporativos</h2>
              <span>Jornadas · Presentaciones · Celebraciones de equipo</span>
              <Link className="text-link text-link--light" href="/eventos-corporativos">
                Ver formatos <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </article>
        </section>

        <section className="gallery-section section-pad" aria-labelledby="gallery-title">
          <div className="gallery-heading section-shell">
            <div>
              <Reveal direction="fade">
                <p className="section-eyebrow">Una selección del entorno</p>
              </Reveal>
              <Reveal direction="fade" className="section-title-reveal" delay={40}>
                <h2 id="gallery-title" className="editorial-section-title">
                  <span>Un paisaje que acompaña</span>
                  <span>cada momento del evento.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal direction="up" delay={110}>
              <p>
                Agua, árboles y luz natural construyen escenarios distintos desde la
                llegada hasta la noche.
              </p>
            </Reveal>
          </div>

          <div className="home-gallery section-shell">
            {environmentImages.slice(1, 4).map((image, index) => (
              <Reveal
                key={image.src}
                direction={index === 0 ? "left" : index === 1 ? "up" : "right"}
                delay={index * 90}
                className={`home-gallery-item home-gallery-item--${index + 1}`}
              >
                <figure className="image-frame">
                  <div className="home-gallery-photo">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      quality={85}
                      sizes="(max-width: 700px) 92vw, 33vw"
                    />
                  </div>
                  <figcaption>{image.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="testimonials-section-home section-pad" aria-labelledby="testimonials-title">
          <div className="testimonials-heading section-shell">
            <div className="testimonials-heading-copy">
              <Reveal direction="fade">
                <p className="section-eyebrow">Experiencias reales</p>
              </Reveal>
              <Reveal direction="fade" className="section-title-reveal" delay={40}>
                <h2 id="testimonials-title" className="editorial-section-title">
                  <span>Historias que también{" "}</span>
                  <span>forman parte de&nbsp;Áurea.</span>
                </h2>
              </Reveal>
              <Reveal direction="up" delay={110}>
                <p className="testimonials-intro">
                  Cada evento se vive de una manera distinta. Estas son algunas
                  experiencias de quienes eligieron nuestros espacios.
                </p>
              </Reveal>
            </div>
          </div>
          <Reveal direction="up" delay={80} className="testimonials-carousel-reveal">
            <TestimonialsCarousel />
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
