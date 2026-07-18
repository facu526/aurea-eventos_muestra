import type { Metadata } from "next";
import { SalonDetailPage } from "@/components/SalonDetailPage";
import { salons } from "@/data/site";

export const metadata: Metadata = {
  title: "Salón Jardín",
  description:
    "Capacidad, características, servicios y galería del Salón Jardín en Canning.",
};

const gallery = [
  { src: "/images/salon-jardin.webp", alt: "Salón Jardín abierto hacia el parque" },
  { src: "/images/aurea-intro-detail.webp", alt: "Mesa íntima preparada con flores blancas" },
  { src: "/images/entorno-luces.webp", alt: "Celebración al aire libre bajo una pérgola" },
] as const;

export default function SalonJardinPage() {
  return (
    <SalonDetailPage
      salon={salons[1]}
      eyebrow="40 a 150 invitados"
      heroDescription="Una propuesta íntima y luminosa, conectada con la galería y el parque para encuentros que buscan cercanía y un ritmo más relajado."
      atmosphereTitle="El parque, siempre cerca."
      atmosphereText="La escala del Salón Jardín favorece celebraciones personales y reuniones cuidadas. Su galería cubierta amplía las posibilidades de uso y mantiene la conexión con el verde durante todo el encuentro."
      gallery={gallery}
    />
  );
}
