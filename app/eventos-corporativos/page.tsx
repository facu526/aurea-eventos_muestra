import type { Metadata } from "next";
import Image from "next/image";
import { EventContactCta } from "@/components/EventContactCta";
import { EventIntroduction } from "@/components/EventIntroduction";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Eventos corporativos en Canning",
  description: "Jornadas de trabajo, lanzamientos, workshops y celebraciones corporativas en un entorno natural cerca de Buenos Aires.",
};

const corporateFormats = [
  { title: "Jornadas y workshops", text: "Configuraciones flexibles para plenarias, trabajo en equipos, pausas de café y actividades al aire libre." },
  { title: "Lanzamientos", text: "Espacio para presentaciones, exhibición de producto, recursos audiovisuales y una recepción con impacto." },
  { title: "Celebraciones de equipo", text: "Cierres de año, aniversarios y reconocimientos con gastronomía, música y momentos que fortalecen vínculos." },
  { title: "Reuniones ejecutivas", text: "Encuentros reservados en un entorno calmo, con servicio atento y la privacidad necesaria para conversar." },
] as const;

export default function EventosCorporativosPage() {
  return (
    <div className="site-shell internal-page">
      <SiteHeader />
      <main>
        <PageHero eyebrow="Eventos corporativos" title="Salir de la oficina para encontrarse de otra manera." description="Espacios versátiles, operación precisa y naturaleza cerca de la ciudad para jornadas que necesitan foco, intercambio y una experiencia memorable." image="/images/experiencia-interior.webp" imageAlt="Salón de Áurea preparado para un encuentro corporativo" />

        <EventIntroduction
          eyebrow="Pensado para equipos"
          title="Una sede que se adapta al objetivo de cada jornada."
          description="Desde una reunión estratégica hasta un lanzamiento de gran escala, organizamos el espacio, la técnica, la gastronomía y los tiempos alrededor de la agenda y la identidad de cada organización."
          image="/images/salon-aurea.webp"
          imageAlt="Salón Áurea preparado para una jornada corporativa"
          items={["Jornadas de trabajo", "Lanzamientos", "Encuentros corporativos"]}
          reverse
        />

        <section className="event-formats section-pad" aria-labelledby="corporate-formats-title">
          <div className="section-heading section-shell corporate-formats-heading">
            <Reveal direction="fade">
              <p className="section-eyebrow">Formatos posibles</p>
            </Reveal>
            <Reveal
              direction="fade"
              className="section-title-reveal corporate-formats-title-reveal"
              delay={40}
            >
              <h2
                id="corporate-formats-title"
                className="editorial-section-title corporate-formats-title"
              >
                <span>Espacio para pensar,{" "}</span>
                <span>presentar y celebrar.</span>
              </h2>
            </Reveal>
          </div>
          <div className="format-grid section-shell">
            {corporateFormats.map((format, index) => <Reveal key={format.title} direction="up" delay={index * 80}><article className="format-card"><span>0{index + 1}</span><h3>{format.title}</h3><p>{format.text}</p></article></Reveal>)}
          </div>
        </section>

        <section className="split-story split-story--dark section-pad">
          <div className="split-story-grid section-shell">
            <Reveal direction="left"><figure className="image-frame"><Image src="/images/salon-aurea.webp" alt="Salón Áurea con montaje versátil para empresas" fill quality={85} sizes="(max-width: 800px) 92vw, 46vw" /></figure></Reveal>
            <Reveal direction="right" delay={100}><div><p className="section-eyebrow section-eyebrow--light">Operación integral</p><h2>Todo listo para que la agenda sea protagonista.</h2><p>Centralizamos la coordinación y alineamos a los equipos técnicos, gastronómicos y de producción. La empresa cuenta con un referente antes y durante el evento.</p><ul><li>Wi-Fi y soporte audiovisual</li><li>Opciones de auditorio, escuela, mesas y livings</li><li>Desayunos, coffee breaks, almuerzos y cócteles</li><li>Estacionamiento y recepción de participantes</li></ul></div></Reveal>
          </div>
        </section>

        <section className="corporate-flow section-pad" aria-labelledby="corporate-flow-title">
          <div className="section-heading section-shell section-heading--center"><p className="section-eyebrow">Una coordinación simple</p><h2 id="corporate-flow-title">Del brief a la jornada.</h2></div>
          <div className="flow-line section-shell">
            {["Brief y objetivos", "Propuesta y plano", "Visita técnica", "Producción coordinada", "Evento y cierre"].map((item, index) => <Reveal key={item} direction="up" delay={index * 70}><div><span>0{index + 1}</span><p>{item}</p></div></Reveal>)}
          </div>
        </section>

        <EventContactCta
          eyebrow="Planifiquemos la jornada"
          title="Armemos una propuesta clara para tu equipo."
          description="Reunimos espacio, gastronomía, técnica y operación en una propuesta organizada alrededor de los objetivos del encuentro."
          detail="Presupuesto integral y visita coordinada."
          image="/images/aurea-intro-main.webp"
          imageAlt="Arquitectura de Áurea preparada para un encuentro corporativo"
          reverse
        />
      </main>
      <SiteFooter />
    </div>
  );
}
