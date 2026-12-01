import { LinksClient } from "@/components/LinksClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Central de Links Oficiais",
  description:
    "Agende sua avaliação no WhatsApp, acesse rotas no Google Maps, Instagram, Threads e conheça os tratamentos da Dra. Roberta Almeida em Curitiba.",
  alternates: {
    canonical: "https://drarobertaalmeida.pages.dev/links",
  },
  openGraph: {
    title: "Central de Links | Dra. Roberta Almeida — Odontologia Integrada",
    description:
      "Agende sua avaliação pelo WhatsApp (41) 98863-7805, trace rota até o consultório no Capão Raso e confira todos os tratamentos.",
    url: "https://drarobertaalmeida.pages.dev/links",
    siteName: "Dra. Roberta Almeida — Odontologia Integrada",
    images: [
      {
        url: "https://drarobertaalmeida.pages.dev/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dra. Roberta Almeida — Central de Links",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Central de Links | Dra. Roberta Almeida",
    description:
      "Canais oficiais de agendamento e localização no Capão Raso, Curitiba.",
    images: ["https://drarobertaalmeida.pages.dev/og-image.jpg"],
  },
};

export default function LinksPage() {
  return <LinksClient />;
}
