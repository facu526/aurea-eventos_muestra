import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VisitCta } from "@/components/VisitCta";
import { salons, services } from "@/data/site";

type Salon = (typeof salons)[number];

type GalleryImage = {
  src: string;
  alt: string;
};

type SalonDetailPageProps = {
  salon: Salon;
  eyebrow: string;
  heroDescription: string;
  atmosphereTitle: string;
  atmosphereText: string;
  gallery: readonly GalleryImage[];
};

export function SalonDetailPage({
  salon,
  eyebrow,
  heroDescription,
  atmosphereTitle,
  atmosphereText,
  gallery,
}: SalonDetailPageProps) {
  return (
    <div className="site-shell internal-page">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow={eyebrow}
          title={salon.name}
          description={heroDescription}
          image={salon.image}
          imageAlt={salon.imageAlt}
        />

        <section className="salon-overview section-pad" aria-labelledby="salon-overview-title">
          <div className="salon-overview-grid section-shell">
            <Reveal direction="left">
              <figure className="image-frame salon-overview-image">
                <Image
                  src={gallery[1].src}
                  alt={gallery[1].alt}
                  fill
                  quality={85}
                  sizes="(max-width: 850px) 92vw, 46vw"
                />
              </figure>
            </Reveal>

            <Reveal direction="right" delay={80}>
              <div className="salon-overview-copy">
                <p className="section-eyebrow">{salon.capacity}</p>
                <h2 id="salon-overview-title">{atmosphereTitle}</h2>
                <p>{atmosphereText}</p>
                <div className="salon-ideal">
                  <strong>Ideal para</strong>
                  {salon.idealFor}
                </div>
                <ul>
                  {salon.features.map((feature) => (
                    <li key={feature}>
                      <span aria-hidden="true">—</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="salon-services section-pad" aria-labelledby="salon-services-title">
          <div className="section-heading section-shell">
            <Reveal direction="fade">
              <p className="section-eyebrow section-eyebrow--light">Servicios disponibles</p>
            </Reveal>
            <Reveal direction="up" className="title-reveal" delay={70}>
              <h2 id="salon-services-title">Una base completa para personalizar.</h2>
            </Reveal>
          </div>
          <div className="salon-services-grid section-shell">
            {services.map((service, index) => (
              <Reveal key={service} direction={index % 2 ? "fade" : "up"} delay={index * 45}>
                <article>
                  <span>0{index + 1}</span>
                  <p>{service}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="detail-gallery-section section-pad" aria-labelledby="detail-gallery-title">
          <div className="section-heading section-shell">
            <Reveal direction="fade">
              <p className="section-eyebrow">Galería del salón</p>
            </Reveal>
            <Reveal direction="up" className="title-reveal" delay={70}>
              <h2 id="detail-gallery-title">Espacios que cambian con cada momento.</h2>
            </Reveal>
          </div>
          <div className="detail-gallery section-shell">
            {gallery.map((image, index) => (
              <Reveal
                key={image.src}
                direction={index === 1 ? "up" : "fade"}
                delay={index * 60}
              >
                <figure className="image-frame">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    quality={85}
                    sizes="(max-width: 700px) 92vw, 33vw"
                  />
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        <VisitCta
          image={salon.image}
          imageAlt={salon.imageAlt}
          salonName={salon.name}
          imagePosition={salon.id === "salon-jardin" ? "center 55%" : "center 48%"}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
