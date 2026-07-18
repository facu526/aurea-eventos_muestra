import type { Metadata } from "next";
import { AvailabilityForm } from "@/components/AvailabilityForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contactá a Áurea Eventos para consultar fechas, salones y propuestas para tu celebración en Canning.",
};

export default function ContactoPage() {
  return (
    <div className="site-shell internal-page">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Contacto"
          title="Conversemos sobre tu evento."
          description="Compartinos los primeros datos de tu celebración y nuestro equipo te orientará sobre los espacios, las fechas y el formato más conveniente."
          image="/images/entorno-atardecer.webp"
          imageAlt="Salón de Áurea iluminado al atardecer"
        />

        <section className="contact-page section-pad" aria-labelledby="contact-form-title">
          <div className="contact-page-grid section-shell">
            <aside>
              <Reveal direction="fade">
                <p className="section-eyebrow section-eyebrow--light">Datos de contacto</p>
              </Reveal>
              <Reveal direction="up" className="title-reveal" delay={70}>
                <h2 id="contact-form-title">Hablemos de tu evento.</h2>
              </Reveal>
              <Reveal direction="fade" delay={120}>
                <p>
                  Contanos qué estás imaginando y coordinamos una primera conversación
                  para orientarte sobre los espacios, las fechas y el formato del evento.
                </p>
              </Reveal>

              <div className="contact-data">
                <div>
                  <span>WhatsApp</span>
                  <a href="https://wa.me/5491155552800" target="_blank" rel="noreferrer">
                    +54 9 11 5555 2800
                  </a>
                </div>
                <div>
                  <span>Teléfono</span>
                  <a href="tel:+541155552800">(011) 5555 2800</a>
                </div>
                <div>
                  <span>Instagram</span>
                  <a href="https://instagram.com/aurea.eventos" target="_blank" rel="noreferrer">
                    @aurea.eventos
                  </a>
                </div>
                <div>
                  <span>Ubicación</span>
                  <p>Corredor de Canning, Buenos Aires</p>
                </div>
                <div>
                  <span>Horarios</span>
                  <p>Lunes a viernes de 10 a 18 h · Sábados con cita previa</p>
                </div>
              </div>
            </aside>

            <Reveal direction="right" delay={80}>
              <AvailabilityForm />
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
