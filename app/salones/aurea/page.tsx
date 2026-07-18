import type { Metadata } from "next";
import { SalonDetailPage } from "@/components/SalonDetailPage";
import { salons } from "@/data/site";

export const metadata: Metadata = {
  title: "Salón Áurea",
  description:
    "Capacidad, características, servicios y galería del Salón Áurea en Canning.",
};

const gallery = [
  { src: "/images/salon-aurea.webp", alt: "Vista amplia del Salón Áurea" },
  { src: "/images/experiencia-interior.webp", alt: "Montaje nocturno y pista del Salón Áurea" },
  { src: "/images/entorno-atardecer.webp", alt: "Exterior del salón al atardecer" },
] as const;

export default function SalonAureaPage() {
  return (
    <SalonDetailPage
      salon={salons[0]}
      eyebrow="100 a 400 invitados"
      heroDescription="Un espacio amplio y versátil, pensado para grandes celebraciones que quieren integrar recepción, parque, cena y pista con naturalidad."
      atmosphereTitle="Escala sin perder calidez."
      atmosphereText="La planta abierta permite organizar distintos momentos sin fragmentar la experiencia. La luz natural, las visuales al parque y la operación independiente acompañan montajes sociales y corporativos de gran formato."
      gallery={gallery}
    />
  );
}
