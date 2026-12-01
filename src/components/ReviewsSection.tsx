"use client";

import { useState, useRef, useEffect } from "react";
import { GOOGLE_REVIEWS } from "@/data/reviews";
import { CLINIC_DATA } from "@/data/clinic";
import { Star, Quote, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { GeometricLines } from "@/components/ui/GeometricLines";
import { useMarqueeLoop } from "@/hooks/useMarqueeLoop";

// Duplicado 2x (54 cards no track) para looping infinito perfeito
const LOOP_REVIEWS = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS];

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedReviewIdx, setSelectedReviewIdx] = useState<number | null>(null);

  const {
    trackRef,
    stepByPixels,
    clearTarget,
    cardInteractionProps,
  } = useMarqueeLoop({
    direction: "left",
    speed: 44,
    isPaused: selectedReviewIdx !== null,
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setSelectedReviewIdx(null);
          clearTarget();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [clearTarget]);

  return (
    <section
      id="avaliacoes"
      ref={sectionRef}
      className="py-16 sm:py-24 bg-[#FFFFFF] dark:bg-[#162333]/50 border-y border-[#DCE5E3] dark:border-[#6BA89E]/15 relative overflow-hidden"
    >
      <GeometricLines variant="reviews" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Cabeçalho Limpo + Controles Discretos */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs uppercase tracking-widest text-[#173B38] dark:text-[#6BA89E] font-body font-semibold mb-2">
              • Reputação Verificada
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-[#0D1622] dark:text-[#EBF2F0] font-semibold leading-tight">
              O que dizem nossos pacientes
            </h2>
            <p className="font-body text-xs sm:text-sm text-[#475866] dark:text-[#B2C3CC] mt-2">
              Depoimentos reais de pacientes e famílias atendidas desde {CLINIC_DATA.sinceYear} no Capão Raso, Curitiba.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {selectedReviewIdx !== null ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedReviewIdx(null);
                  clearTarget();
                }}
                className="inline-flex items-center gap-1.5 text-[0.6875rem] px-3 py-1.5 rounded-full bg-[#F4F7F6] dark:bg-[#0D1622] border border-[#6BA89E]/40 text-[#0D1622] dark:text-[#EBF2F0] font-medium cursor-pointer"
              >
                <Pause className="w-3 h-3 text-[#173B38] dark:text-[#6BA89E]" />
                <span>Pausado • Retomar</span>
              </button>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[0.6875rem] px-3 py-1.5 rounded-full bg-[#F4F7F6] dark:bg-[#0D1622] border border-[#DCE5E3] dark:border-[#6BA89E]/20 text-[#173B38] dark:text-[#6BA89E] font-medium">
                <Play className="w-3 h-3" />
                <span>Em looping contínuo</span>
              </span>
            )}

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepByPixels(360)}
                className="p-2.5 rounded-full bg-[#F4F7F6] dark:bg-[#0D1622] border border-[#DCE5E3] dark:border-[#6BA89E]/25 text-[#0D1622] dark:text-[#EBF2F0] hover:border-[#6BA89E] cursor-pointer transition-colors"
                aria-label="Avaliações anteriores"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => stepByPixels(-360)}
                className="p-2.5 rounded-full bg-[#F4F7F6] dark:bg-[#0D1622] border border-[#DCE5E3] dark:border-[#6BA89E]/25 text-[#0D1622] dark:text-[#EBF2F0] hover:border-[#6BA89E] cursor-pointer transition-colors"
                aria-label="Próximas avaliações"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Esteira Horizontal Contínua Infinita (Direita -> Esquerda) */}
        <div className="relative w-full overflow-hidden py-2 mb-6">
          <div ref={trackRef} className="flex w-max will-change-transform">
            {LOOP_REVIEWS.map((rev, index) => {
              const realIdx = index % GOOGLE_REVIEWS.length;
              const isSelected = selectedReviewIdx === realIdx;
              return (
                <article
                  key={index}
                  {...cardInteractionProps}
                  onClick={() =>
                    setSelectedReviewIdx(isSelected ? null : realIdx)
                  }
                  className={`mr-4 sm:mr-5 w-[295px] sm:w-[350px] shrink-0 rounded-2xl transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between cursor-pointer border ${
                    isSelected
                      ? "bg-[#F4F7F6] dark:bg-[#0D1622] border-[#6BA89E] ring-1 ring-[#6BA89E]/40 shadow-lg"
                      : "bg-[#F4F7F6] dark:bg-[#0D1622] border-[#DCE5E3] dark:border-[#6BA89E]/20 hover:border-[#6BA89E]/60"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                      <Quote className="w-4 h-4 text-[#6BA89E]/50" />
                    </div>

                    <p className="font-body text-xs sm:text-sm text-[#0D1622] dark:text-[#EBF2F0] leading-relaxed">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#DCE5E3] dark:border-[#6BA89E]/15">
                    <p className="font-heading text-sm font-semibold text-[#0D1622] dark:text-[#EBF2F0]">
                      {rev.author}
                    </p>
                    <p className="text-[0.6875rem] font-body text-[#6C7D8A] dark:text-[#8499A6]">
                      {rev.badge ? `${rev.badge} • ` : ""}
                      {rev.date}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <a
            href={CLINIC_DATA.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-body font-semibold text-[#173B38] dark:text-[#6BA89E] hover:underline"
          >
            <span>Ver localização e avaliações completas no Google Maps</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
