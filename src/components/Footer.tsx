"use client";

import Link from "next/link";
import Image from "next/image";
import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { TREATMENTS } from "@/data/treatments";
import { MapPin, Phone, Clock, ChevronRight } from "lucide-react";
import { WhatsAppIcon, InstagramIcon, ThreadsIcon } from "@/components/SocialIcons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DCE5E3] bg-[#FFFFFF] text-[#475866] transition-colors duration-300 dark:border-[#6BA89E]/20 dark:bg-[#0D1622] dark:text-[#B2C3CC]">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Coluna 1: Marca e Apresentação */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative h-14 w-44">
                <Image
                  src="/logo.webp"
                  alt={CLINIC_DATA.fullName}
                  fill
                  className="object-contain object-left"
                  sizes="180px"
                />
              </div>
            </Link>
            <p className="font-body text-sm leading-relaxed text-[#475866] dark:text-[#B2C3CC]">
              Consultório odontológico no bairro Capão Raso em Curitiba desde{" "}
              {CLINIC_DATA.sinceYear}. Cuidado acolhedor, transparente e sem
              pressa para toda a família.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={CLINIC_DATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-[#F4F7F6] dark:bg-[#162333] border border-[#DCE5E3] dark:border-[#6BA89E]/25 text-[#173B38] dark:text-[#6BA89E] hover:border-[#6BA89E] transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={CLINIC_DATA.threadsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-[#F4F7F6] dark:bg-[#162333] border border-[#DCE5E3] dark:border-[#6BA89E]/25 text-[#173B38] dark:text-[#6BA89E] hover:border-[#6BA89E] transition-colors"
                aria-label="Threads"
              >
                <ThreadsIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Coluna 2: Especialidades */}
          <div>
            <h3 className="font-heading text-sm font-semibold tracking-wider text-[#0D1622] uppercase dark:text-[#EBF2F0]">
              Especialidades
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-body">
              {TREATMENTS.slice(0, 6).map((trat) => (
                <li key={trat.slug}>
                  <Link
                    href={`/tratamentos/${trat.slug}`}
                    className="flex items-center gap-1.5 text-[#475866] transition-colors hover:text-[#173B38] dark:text-[#B2C3CC] dark:hover:text-[#6BA89E]"
                  >
                    <ChevronRight className="h-3 w-3 text-[#6BA89E]" />
                    <span>{trat.shortTitle}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/tratamentos"
                  className="inline-block pt-1 text-xs font-semibold text-[#173B38] hover:underline dark:text-[#6BA89E]"
                >
                  Ver todos os {TREATMENTS.length} tratamentos →
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Institucional */}
          <div>
            <h3 className="font-heading text-sm font-semibold tracking-wider text-[#0D1622] uppercase dark:text-[#EBF2F0]">
              Institucional
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-body">
              <li>
                <Link
                  href="/sobre"
                  className="text-[#475866] transition-colors hover:text-[#173B38] dark:text-[#B2C3CC] dark:hover:text-[#6BA89E]"
                >
                  Sobre a Dra. Roberta Almeida
                </Link>
              </li>
              <li>
                <Link
                  href="/#clinica"
                  className="text-[#475866] transition-colors hover:text-[#173B38] dark:text-[#B2C3CC] dark:hover:text-[#6BA89E]"
                >
                  Nossa Estrutura
                </Link>
              </li>
              <li>
                <Link
                  href="/#avaliacoes"
                  className="text-[#475866] transition-colors hover:text-[#173B38] dark:text-[#B2C3CC] dark:hover:text-[#6BA89E]"
                >
                  Avaliações no Google
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-[#475866] transition-colors hover:text-[#173B38] dark:text-[#B2C3CC] dark:hover:text-[#6BA89E]"
                >
                  Blog &amp; Orientações
                </Link>
              </li>
              <li>
                <Link
                  href="/links"
                  className="text-[#475866] transition-colors hover:text-[#173B38] dark:text-[#B2C3CC] dark:hover:text-[#6BA89E]"
                >
                  Central de Links (Bio)
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="text-[#475866] transition-colors hover:text-[#173B38] dark:text-[#B2C3CC] dark:hover:text-[#6BA89E]"
                >
                  Contato &amp; Rotas
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Localização & Atendimento */}
          <div>
            <h3 className="font-heading text-sm font-semibold tracking-wider text-[#0D1622] uppercase dark:text-[#EBF2F0]">
              Atendimento
            </h3>
            <div className="mt-4 space-y-3 text-sm font-body text-[#475866] dark:text-[#B2C3CC]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6BA89E]" />
                <span className="leading-snug">{CLINIC_DATA.address.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#6BA89E]" />
                <span>Seg a Sex: 08h–20h | Sáb: 08h–12h</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#6BA89E]" />
                <span>{CLINIC_DATA.phone}</span>
              </div>
            </div>

            <div className="mt-5">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-accessible w-full py-2.5 text-xs"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#6BA89E] dark:text-[#0D1622]" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Rodapé Inferior */}
        <div className="mt-12 border-t border-[#DCE5E3] pt-6 text-center text-xs text-[#6C7D8A] dark:border-[#6BA89E]/20 dark:text-[#8499A6]">
          <p>
            © {currentYear} {CLINIC_DATA.fullName}. Desde {CLINIC_DATA.sinceYear} em Curitiba - PR.
          </p>
        </div>
      </div>
    </footer>
  );
}
