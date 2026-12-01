"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { CLINIC_DATA } from "@/data/clinic";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { GeometricLines } from "@/components/ui/GeometricLines";

const CLINIC_PHOTOS = [
  {
    src: "/Clínica/2.webp",
    title: "Fachada no Capão Raso — Nº 261",
    desc: "Fácil identificação e acesso prático na Rua José Pereira de Araújo, 261.",
  },
  {
    src: "/Clínica/1.webp",
    title: "Recepção Clara e Acolhedora",
    desc: "Espaço preparado para receber você com pontualidade e tranquilidade.",
  },
  {
    src: "/Clínica/3.webp",
    title: "Sala de Espera Confortável",
    desc: "Ambiente climatizado, limpo e sereno pensado para o bem-estar da sua família.",
  },
  {
    src: "/Clínica/4.webp",
    title: "Acesso aos Consultórios",
    desc: "Salas individuais equipadas com rigorosos protocolos de biossegurança.",
  },
];

const TIMELINE_STEPS = [
  {
    step: "01",
    title: "Escuta & Avaliação Detalhada",
    desc: "Ouvimos suas queixas e expectativas com calma para um diagnóstico preciso.",
  },
  {
    step: "02",
    title: "Explicação Transparente",
    desc: "Apresentamos com clareza todas as alternativas de tratamento e etapas.",
  },
  {
    step: "03",
    title: "Execução Confortável",
    desc: "Consultórios privativos, biossegurança rigorosa e técnicas suaves.",
  },
  {
    step: "04",
    title: "Acompanhamento Contínuo",
    desc: "Manutenção preventiva periódica para preservar a saúde do seu sorriso.",
  },
];

export function ClinicGallery() {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const closePhoto = useCallback(() => setActivePhotoIndex(null), []);
  const nextPhoto = useCallback(
    () =>
      setActivePhotoIndex((p) =>
        p !== null ? (p + 1) % CLINIC_PHOTOS.length : null
      ),
    []
  );
  const prevPhoto = useCallback(
    () =>
      setActivePhotoIndex((p) =>
        p !== null ? (p - 1 + CLINIC_PHOTOS.length) % CLINIC_PHOTOS.length : null
      ),
    []
  );

  useEffect(() => {
    if (activePhotoIndex === null) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePhoto();
      if (e.key === "ArrowRight") nextPhoto();
      if (e.key === "ArrowLeft") prevPhoto();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = orig;
      window.removeEventListener("keydown", onKey);
    };
  }, [activePhotoIndex, closePhoto, nextPhoto, prevPhoto]);

  return (
    <section
      id="clinica"
      className="py-16 sm:py-24 bg-[#F4F7F6] dark:bg-[#0D1622] relative overflow-hidden"
    >
      <GeometricLines variant="clinic" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Coluna de Texto + Timeline Vertical (5 colunas) */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="inline-block text-xs uppercase tracking-widest text-[#173B38] dark:text-[#6BA89E] font-body font-semibold mb-2">
                • Estrutura em Capão Raso, Curitiba
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#0D1622] dark:text-[#EBF2F0] leading-tight">
                Ambiente tranquilo, acolhedor e pensado para o seu conforto
              </h2>
            </div>

            <p className="font-body text-sm sm:text-base text-[#475866] dark:text-[#B2C3CC] leading-relaxed">
              Localizado na {CLINIC_DATA.address.shortAddress}, nosso consultório
              foi planejado para transmitir calma desde a chegada, com salas
              reservadas e atendimento gentil da recepção aos dentistas.
            </p>

            {/* Processo de Atendimento (Linha Vertical) */}
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider font-body font-semibold text-[#173B38] dark:text-[#6BA89E] mb-4">
                Como funciona o atendimento
              </p>
              <div className="relative border-l border-[#6BA89E]/45 ml-3 pl-5 space-y-4">
                {TIMELINE_STEPS.map((st) => (
                  <div key={st.step} className="relative">
                    <span className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#6BA89E] ring-4 ring-[#F4F7F6] dark:ring-[#0D1622]" />
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading text-xs font-bold text-[#173B38] dark:text-[#6BA89E]">
                        {st.step}
                      </span>
                      <h3 className="font-heading text-sm sm:text-base font-semibold text-[#0D1622] dark:text-[#EBF2F0]">
                        {st.title}
                      </h3>
                    </div>
                    <p className="font-body text-xs text-[#475866] dark:text-[#B2C3CC] mt-0.5 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Galeria de Fotos Reais com Lightbox (7 colunas) */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {CLINIC_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActivePhotoIndex(idx)}
                className={`group relative overflow-hidden rounded-2xl border border-[#DCE5E3] dark:border-[#6BA89E]/20 bg-[#E8EFEE] dark:bg-[#162333] shadow-sm hover:shadow-xl transition-all duration-300 text-left cursor-pointer ${
                  idx === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1622]/80 via-[#0D1622]/15 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <span className="absolute top-3 right-3 p-2 rounded-full bg-white/85 dark:bg-[#0D1622]/85 text-[#0D1622] dark:text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-heading text-sm sm:text-base font-semibold">
                    {photo.title}
                  </h3>
                  <p className="mt-0.5 font-body text-[11px] sm:text-xs text-gray-200 line-clamp-1">
                    {photo.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Lightbox */}
      {activePhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D1622]/90 backdrop-blur-md animate-fade-in"
          onClick={closePhoto}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#0D1622] border border-[#6BA89E]/25 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closePhoto}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer"
              aria-label="Fechar foto"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={CLINIC_PHOTOS[activePhotoIndex].src}
                alt={CLINIC_PHOTOS[activePhotoIndex].title}
                fill
                className="object-contain"
                sizes="1000px"
              />

              <button
                type="button"
                onClick={prevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={nextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/90 cursor-pointer"
                aria-label="Próxima foto"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="p-5 bg-[#0D1622] text-white flex items-center justify-between gap-4">
              <div>
                <h3 className="font-heading text-lg font-semibold">
                  {CLINIC_PHOTOS[activePhotoIndex].title}
                </h3>
                <p className="text-xs text-[#B2C3CC] mt-0.5">
                  {CLINIC_PHOTOS[activePhotoIndex].desc}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#6BA89E] shrink-0">
                {activePhotoIndex + 1} / {CLINIC_PHOTOS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
