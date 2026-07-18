import type { Metadata } from "next";
import { FaqContactCta } from "@/components/FaqContactCta";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { faqs } from "@/data/site";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Respuestas sobre reservas, capacidades, gastronomía, servicios, clima y organización de eventos en Áurea Eventos.",
};

const extraFaqs = [
  { question: "¿Qué incluye la contratación del salón?", answer: "La base contempla el uso del espacio durante el horario acordado, mobiliario estándar, climatización, estacionamiento, limpieza, seguridad y coordinación operativa. La gastronomía, técnica y adicionales se detallan claramente en cada propuesta." },
  { question: "¿Cuál es la duración habitual de un evento?", answer: "Depende del formato. Las celebraciones sociales suelen contemplar entre 7 y 9 horas totales, mientras que las jornadas corporativas se arman según agenda. La propuesta indica tiempos de armado, evento y desarme." },
  { question: "¿Hay opciones para personas con restricciones alimentarias?", answer: "Sí. Podemos contemplar alternativas vegetarianas, veganas, sin TACC y otras necesidades informadas con anticipación. La coordinación valida el listado final antes del evento." },
  { question: "¿El predio es accesible?", answer: "Los accesos principales, salones y sanitarios permiten circulación sin desniveles. Si una persona necesita asistencia específica, la planificamos previamente para recibirla con comodidad." },
] as const;

export default function PreguntasFrecuentesPage() {
  const allFaqs = [...faqs, ...extraFaqs];

  return (
    <div className="site-shell internal-page">
      <SiteHeader />
      <main>
        <PageHero eyebrow="Preguntas frecuentes" title="Información clara para planificar con tranquilidad." description="Reunimos las dudas más habituales sobre espacios, servicios y organización. Si tu pregunta no está acá, escribinos y te respondemos personalmente." image="/images/entorno-lago.webp" imageAlt="Lago y parque de Áurea Eventos en Canning" />

        <section className="faq-page-section section-pad" aria-labelledby="faq-page-title">
          <div className="faq-page-layout section-shell">
            <aside><p className="section-eyebrow">Todo lo importante</p><h2 id="faq-page-title">Antes de reservar.</h2><p>Las condiciones definitivas se detallan en la propuesta de cada evento. Estas respuestas sirven como primera orientación.</p></aside>
            <div className="faq-list faq-list--large">
              {allFaqs.map((faq, index) => (
                <Reveal key={faq.question} direction="up" delay={(index % 4) * 50}>
                  <details><summary><span className="faq-number">{String(index + 1).padStart(2, "0")}</span>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <FaqContactCta />
      </main>
      <SiteFooter />
    </div>
  );
}
