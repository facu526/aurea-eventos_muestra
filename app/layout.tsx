import type { Metadata, Viewport } from "next";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aureaeventos.com.ar"),
  title: {
    default: "Áurea Eventos | Salones en Canning",
    template: "%s | Áurea Eventos",
  },
  description:
    "Salones rodeados de naturaleza para eventos sociales y corporativos en Canning, Buenos Aires.",
  keywords: ["salón de eventos", "Canning", "casamientos", "fiestas de 15", "eventos corporativos"],
  authors: [{ name: "Áurea Eventos" }],
  creator: "Áurea Eventos",
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Áurea Eventos",
    title: "Áurea Eventos | Salones en Canning",
    description: "Encuentros que encuentran su lugar. Eventos sociales y corporativos rodeados de naturaleza.",
  },
  twitter: {
    card: "summary",
    title: "Áurea Eventos | Salones en Canning",
    description: "Encuentros que encuentran su lugar.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080A09",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
