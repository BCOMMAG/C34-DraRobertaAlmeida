import Link from "next/link";
import Image from "next/image";
import { TREATMENTS } from "@/data/treatments";
import { getWhatsAppLink } from "@/data/clinic";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tratamentos & Especialidades Odontológicas",
  description:
    "Implantes Dentários, Invisalign, Aparelho Ortodôntico, Prótese Total, Ponte Fixa, Clareamento Dental, Tratamento de Canal, Extração de Siso e Cirurgias em Curitiba.",
};

export default function TratamentosPage() {
  return (
    <div className="pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block text-xs uppercase tracking-widest text-[#173B38] dark:text-[#6BA89E] font-body font-semibold mb-2">
            • Odontologia Integrada em Curitiba
          </span>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#0D1622] sm:text-5xl dark:text-[#EBF2F0]">
            Nossos Tratamentos
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-body text-base text-[#475866] sm:text-lg dark:text-[#B2C3CC]">
            Soluções odontológicas completas com foco em função mastigatória,
            estética natural e atendimento tranquilo no Capão Raso.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((trat) => (
            <div
              key={trat.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE5E3] bg-[#FFFFFF] shadow-xs transition-all duration-300 hover-lift hover:border-[#6BA89E] dark:border-[#6BA89E]/20 dark:bg-[#162333]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8EFEE] dark:bg-[#0D1622]">
                <Image
                  src={trat.image}
                  alt={trat.title}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1622]/60 via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-3 left-3 rounded-lg bg-[#0D1622]/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {trat.shortTitle}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-heading text-xl font-semibold text-[#0D1622] group-hover:text-[#173B38] dark:text-[#EBF2F0] dark:group-hover:text-[#6BA89E]">
                  {trat.title}
                </h2>
                <p className="mt-2 font-body text-xs leading-relaxed text-[#475866] line-clamp-2 dark:text-[#B2C3CC]">
                  {trat.subtitle}
                </p>

                <div className="mt-4 space-y-2 border-t border-[#DCE5E3]/70 pt-3 dark:border-[#6BA89E]/15">
                  {trat.benefits.slice(0, 3).map((ben, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-[#0D1622] dark:text-[#EBF2F0]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#6BA89E]" />
                      <span className="truncate">{ben}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6 flex items-center justify-between">
                  <Link
                    href={`/tratamentos/${trat.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#173B38] group-hover:text-[#6BA89E] dark:text-[#6BA89E]"
                  >
                    <span>Ver detalhes</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <a
                    href={getWhatsAppLink(`Olá! Gostaria de agendar uma avaliação para ${trat.title} com a Dra. Roberta Almeida.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#F4F7F6] dark:bg-[#0D1622] border border-[#DCE5E3] dark:border-[#6BA89E]/25 px-3.5 py-1.5 text-xs font-semibold text-[#173B38] dark:text-[#6BA89E] hover:border-[#6BA89E]"
                  >
                    Agendar
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
