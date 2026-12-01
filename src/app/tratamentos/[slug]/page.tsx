import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { TREATMENTS } from "@/data/treatments";
import { CLINIC_DATA, getWhatsAppLink } from "@/data/clinic";
import { CheckCircle2, ChevronRight, HelpCircle, Clock, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import type { Metadata } from "next";

export function generateStaticParams() {
  return TREATMENTS.map((trat) => ({
    slug: trat.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === slug);

  if (!treatment) {
    return { title: "Tratamento Não Encontrado" };
  }

  return {
    title: `${treatment.title} em Curitiba`,
    description: treatment.description.slice(0, 160),
    openGraph: {
      title: `${treatment.title} | Dra. Roberta Almeida`,
      description: treatment.subtitle,
      images: [{ url: treatment.image }],
    },
  };
}

export default async function TreatmentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === slug);

  if (!treatment) {
    notFound();
  }

  const whatsappMsg = getWhatsAppLink(
    `Olá! Gostaria de agendar uma avaliação para ${treatment.title} com a Dra. Roberta Almeida.`
  );

  return (
    <div className="pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs font-medium text-[#6C7D8A] dark:text-[#8499A6]">
          <Link href="/" className="hover:text-[#173B38] dark:hover:text-[#6BA89E]">
            Início
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/tratamentos" className="hover:text-[#173B38] dark:hover:text-[#6BA89E]">
            Tratamentos
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-[#0D1622] font-semibold dark:text-[#EBF2F0]">
            {treatment.shortTitle}
          </span>
        </nav>

        <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block text-xs uppercase tracking-widest text-[#173B38] dark:text-[#6BA89E] font-body font-semibold mb-2">
              • Odontologia Integrada — Capão Raso, Curitiba
            </span>

            <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#0D1622] sm:text-4xl lg:text-5xl dark:text-[#EBF2F0]">
              {treatment.title}
            </h1>

            <p className="mt-4 font-body text-lg font-medium text-[#173B38] dark:text-[#6BA89E]">
              {treatment.subtitle}
            </p>

            <p className="mt-4 font-body text-base leading-relaxed text-[#475866] dark:text-[#B2C3CC]">
              {treatment.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={whatsappMsg}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-accessible px-8 py-3.5 text-sm font-semibold shadow-md"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#6BA89E] dark:text-[#0D1622]" />
                <span>Agendar Avaliação no WhatsApp</span>
              </a>

              <Link
                href="/tratamentos"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE5E3] bg-[#FFFFFF] px-6 py-3.5 text-sm font-semibold text-[#0D1622] shadow-xs transition-colors hover:border-[#6BA89E] dark:border-[#6BA89E]/25 dark:bg-[#162333] dark:text-[#EBF2F0]"
              >
                <span>Ver Outros Tratamentos</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#DCE5E3] shadow-xl dark:border-[#6BA89E]/25">
              <Image
                src={treatment.image}
                alt={treatment.title}
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 500px"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-[#DCE5E3] bg-[#FFFFFF] p-8 shadow-xs dark:border-[#6BA89E]/20 dark:bg-[#162333]">
            <h2 className="font-heading text-xl font-semibold text-[#0D1622] dark:text-[#EBF2F0]">
              Principais Benefícios
            </h2>
            <div className="mt-6 space-y-3.5">
              {treatment.benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#6BA89E]" />
                  <span className="font-body text-sm text-[#475866] dark:text-[#B2C3CC]">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE5E3] bg-[#FFFFFF] p-8 shadow-xs dark:border-[#6BA89E]/20 dark:bg-[#162333]">
            <h2 className="font-heading text-xl font-semibold text-[#0D1622] dark:text-[#EBF2F0]">
              Quando é Indicado?
            </h2>
            <div className="mt-6 space-y-3.5">
              {treatment.indications.map((ind, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#173B38] dark:text-[#6BA89E]" />
                  <span className="font-body text-sm text-[#475866] dark:text-[#B2C3CC]">
                    {ind}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {treatment.faq && treatment.faq.length > 0 && (
          <div className="mt-16 rounded-3xl border border-[#DCE5E3] bg-[#FFFFFF] p-8 dark:border-[#6BA89E]/20 dark:bg-[#162333] sm:p-12">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#173B38] dark:text-[#6BA89E]">
              <HelpCircle className="h-4 w-4" />
              <span>Dúvidas Comuns</span>
            </div>
            <h2 className="mt-2 font-heading text-2xl font-semibold text-[#0D1622] dark:text-[#EBF2F0]">
              Perguntas sobre {treatment.shortTitle}
            </h2>

            <div className="mt-8 space-y-4">
              {treatment.faq.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#DCE5E3] bg-[#F4F7F6] p-6 dark:border-[#6BA89E]/20 dark:bg-[#0D1622]"
                >
                  <h3 className="font-heading text-base font-semibold text-[#0D1622] dark:text-[#EBF2F0]">
                    {item.q}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#475866] dark:text-[#B2C3CC]">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14 rounded-2xl border border-[#DCE5E3] bg-[#FFFFFF] p-6 shadow-xs sm:p-8 dark:border-[#6BA89E]/20 dark:bg-[#162333]">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h3 className="font-heading text-lg font-semibold text-[#0D1622] dark:text-[#EBF2F0]">
                {CLINIC_DATA.fullName}
              </h3>
              <div className="mt-2 flex flex-wrap gap-4 text-xs text-[#475866] dark:text-[#B2C3CC]">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#6BA89E]" />
                  {CLINIC_DATA.address.shortAddress}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#6BA89E]" />
                  Seg a Sex: 08h–20h | Sáb: 08h–12h
                </span>
              </div>
            </div>

            <a
              href={whatsappMsg}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-accessible px-6 py-3 text-sm font-semibold"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#6BA89E] dark:text-[#0D1622]" />
              <span>Agendar Consulta</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
