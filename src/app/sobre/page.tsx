import { DoctorSection } from "@/components/DoctorSection";
import { ClinicGallery } from "@/components/ClinicGallery";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre a Clínica & Dra. Roberta Almeida",
  description:
    "Conheça a história do consultório da Dra. Roberta Almeida em Curitiba desde 2012, nossa estrutura no Capão Raso e nossa filosofia de atendimento humanizado.",
};

export default function SobrePage() {
  return (
    <div className="pt-20">
      <DoctorSection />
      <ClinicGallery />
    </div>
  );
}
