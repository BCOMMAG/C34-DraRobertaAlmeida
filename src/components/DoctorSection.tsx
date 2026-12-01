"use client";

import Image from "next/image";
import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { CheckCircle2, HeartHandshake } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GeometricLines } from "@/components/ui/GeometricLines";

export function DoctorSection() {
  const pillars = [
    "Atuação contínua no Capão Raso desde 2012",
    "Atendimento humanizado, sereno e sem pressa para quem tem receio de dentista",
    "Explicação transparente de cada diagnóstico, alternativa e etapa",
    "Horário estendido de segunda a sexta até as 20h e sábados até 12h",
  ];

  return (
    <section
      id="sobre"
      className="relative py-16 sm:py-24 bg-[#F4F7F6] dark:bg-[#0D1622] border-b border-[#DCE5E3] dark:border-[#6BA89E]/15 overflow-hidden"
    >
      <GeometricLines variant="clinic" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Fotografia da Dra. Roberta Almeida (5 colunas) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md aspect-[3/4] rounded-3xl overflow-hidden border border-[#DCE5E3] dark:border-[#6BA89E]/25 bg-[#FFFFFF] dark:bg-[#162333] p-2 shadow-xl">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src="/foto-perfil.webp"
                  alt={`${CLINIC_DATA.name} — Reabilitação Oral e Estética`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1622]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-heading text-xl font-semibold">
                    {CLINIC_DATA.name}
                  </p>
                  <p className="font-body text-xs text-[#EBF2F0]/85">
                    {CLINIC_DATA.subtitle} • Desde {CLINIC_DATA.sinceYear}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Apresentação Profissional (7 colunas) */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="inline-block text-xs uppercase tracking-widest text-[#173B38] dark:text-[#6BA89E] font-body font-semibold mb-2">
                • Odontologia Integrada Desde {CLINIC_DATA.sinceYear}
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#0D1622] dark:text-[#EBF2F0] leading-tight">
                Mais do que procedimentos: devolvemos qualidade de vida e o prazer de sorrir
              </h2>
            </div>

            <p className="font-body text-sm sm:text-base text-[#475866] dark:text-[#B2C3CC] leading-relaxed">
              Desde {CLINIC_DATA.sinceYear}, o consultório da{" "}
              <strong className="text-[#0D1622] dark:text-[#EBF2F0]">
                {CLINIC_DATA.name}
              </strong>{" "}
              constrói relações de confiança duradouras com pacientes e gerações
              inteiras de famílias no bairro Capão Raso, em Curitiba.
            </p>

            <p className="font-body text-sm sm:text-base text-[#475866] dark:text-[#B2C3CC] leading-relaxed">
              Cada paciente é ouvido com calma e tratado com respeito. Do
              alívio imediato de uma dor ou extração de siso ao planejamento de
              implantes dentários, Invisalign e próteses fixas, nossa equipe atua
              unida para oferecer segurança clínica e acolhimento real.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {pillars.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FFFFFF] dark:bg-[#162333] border border-[#DCE5E3] dark:border-[#6BA89E]/20"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#173B38] dark:text-[#6BA89E] shrink-0 mt-0.5" />
                  <span className="font-body text-xs sm:text-sm text-[#0D1622] dark:text-[#EBF2F0] leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <MagneticButton strength={0.22}>
                <a
                  href={getWhatsAppLink("Olá! Gostaria de agendar uma consulta com a Dra. Roberta Almeida.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-accessible py-3.5 px-7 text-xs sm:text-sm font-semibold shadow-md"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#6BA89E] dark:text-[#0D1622]" />
                  <span>Agendar Minha Consulta</span>
                </a>
              </MagneticButton>

              <span className="inline-flex items-center gap-2 text-xs font-body text-[#475866] dark:text-[#B2C3CC]">
                <HeartHandshake className="w-4 h-4 text-[#6BA89E]" />
                <span>Atendimento acolhedor para toda a família</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
