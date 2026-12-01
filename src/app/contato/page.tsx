import { LocationSection } from "@/components/LocationSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato & Localização no Capão Raso",
  description:
    "Endereço, mapa interativo com botão de rotas, WhatsApp (41) 98863-7805 e horários estendidos até 20h do consultório da Dra. Roberta Almeida em Curitiba.",
};

export default function ContatoPage() {
  return (
    <div className="pt-20">
      <LocationSection />
    </div>
  );
}
