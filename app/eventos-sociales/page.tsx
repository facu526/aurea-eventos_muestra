import type { Metadata } from "next";
import Image from "next/image";
import { EventContactCta } from "@/components/EventContactCta";
import { EventIntroduction } from "@/components/EventIntroduction";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { processSteps } from "@/data/site";

export const metadata: Metadata = {
  title: "Eventos sociales en Canning",
  description: "Casamientos, fiestas de 15, cumpleaños y aniversarios en salones rodeados de naturaleza en Canning.",
};

const socialEvents = [
  { title: "Casamientos", text: "Ceremonia, recepción y fiesta conectadas por un mismo relato. Diseñamos los tiempos y espacios para que el día fluya con naturalidad." },
  { title: "Fiestas de 15", text: "Una celebración dinámica y personal, con momentos para la familia, los amigos, las fotos y una pista que tenga verdadera presencia." },
  { title: "Cumpleaños y aniversarios", text: "Encuentros íntimos o grandes festejos con una propuesta flexible, buena gastronomía y el parque como marco." },
  { title: "Civiles y celebraciones de día", text: "Almuerzos, atardeceres y ceremonias cercanas que aprovechan la luz natural, la galería y los sectores verdes." },
] as const;

export default function EventosSocialesPage() {
  return (
    <div className="site-shell internal-page">
      <SiteHeader />
      <main>
        <PageHero eyebrow="Eventos sociales" title="Celebrar a tu manera, con todo lo necesario alrededor." description="Creamos una experiencia coherente con tu historia: desde la primera bienvenida hasta el momento en que la pista se enciende." image="/images/entorno-luces.webp" imageAlt="Celebración social al aire libre bajo una pérgola" />

        <EventIntroduction
          eyebrow="Una propuesta personal"
          title="No repetimos fórmulas. Cada celebración empieza con una historia distinta."
          description="El salón, el parque, la gastronomía y la ambientación se piensan como partes de una misma experiencia. Escuchamos qué quieren celebrar y acompañamos cada decisión para que puedan disfrutar de verdad."
          image="/images/aurea-intro-detail.webp"
          imageAlt="Mesa preparada para una celebración social en Áurea"
          items={["Casamientos", "Cumpleaños", "Aniversarios"]}
        />

        <section className="event-formats section-pad" aria-labelledby="formats-title">
          <div className="section-heading section-shell"><p className="section-eyebrow">Celebraciones</p><h2 id="formats-title">Cada momento pide una energía distinta.</h2></div>
          <div className="format-grid section-shell">
            {socialEvents.map((event, index) => (
              <Reveal key={event.title} direction="up" delay={index * 80}><article className="format-card"><span>0{index + 1}</span><h3>{event.title}</h3><p>{event.text}</p></article></Reveal>
            ))}
          </div>
        </section>

        <section className="split-story section-pad">
          <div className="split-story-grid section-shell">
            <Reveal direction="left"><figure className="image-frame"><Image src="/images/aurea-intro-detail.webp" alt="Mesa elegante preparada para un evento social" fill quality={85} sizes="(max-width: 800px) 92vw, 46vw" /></figure></Reveal>
            <Reveal direction="right" delay={100}><div><p className="section-eyebrow">Diseño y producción</p><h2>Lo visible emociona. Lo invisible hace que todo funcione.</h2><p>Coordinación, cronograma, proveedores, armado, gastronomía, técnica y plan de clima trabajan detrás de escena. La atención se siente cercana, pero la operación es precisa.</p><ul><li>Reunión de planificación y visita técnica</li><li>Propuesta gastronómica adaptable</li><li>Coordinación de ceremonia y momentos especiales</li><li>Articulación con ambientación, foto, video y música</li></ul></div></Reveal>
          </div>
        </section>

        <section className="process-section section-pad" aria-labelledby="social-process-title">
          <div className="section-heading section-shell section-heading--center"><p className="section-eyebrow">Cómo trabajamos</p><h2 id="social-process-title">Un camino claro hasta el gran día.</h2></div>
          <div className="process-grid section-shell">{processSteps.map((step, index) => <Reveal key={step.number} direction="up" delay={index * 90}><article className="process-card"><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></article></Reveal>)}</div>
        </section>

        <EventContactCta
          eyebrow="Empecemos a imaginar"
          title="Contanos cómo imaginás tu celebración."
          description="Te ayudamos a encontrar el salón, el formato y los detalles que mejor acompañen tu idea."
          detail="Coordinamos una primera visita para conocer el espacio."
          image="/images/entorno-atardecer.webp"
          imageAlt="Celebración social preparada en Áurea al atardecer"
        />
      </main>
      <SiteFooter />
    </div>
  );
}
