"use client";

import { useState, useEffect } from "react";
import { getWhatsAppLink } from "@/data/clinic";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { X } from "lucide-react";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
      setShowTooltip(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
      {showTooltip && (
        <div className="relative hidden max-w-xs rounded-2xl border border-[#DCE5E3] bg-[#FFFFFF] p-3.5 shadow-xl sm:block dark:border-[#6BA89E]/25 dark:bg-[#162333]">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-[#6C7D8A] hover:text-[#0D1622] dark:hover:text-[#EBF2F0] cursor-pointer"
            aria-label="Fechar mensagem"
          >
            <X className="h-3 w-3" />
          </button>
          <p className="text-xs font-heading font-semibold text-[#0D1622] dark:text-[#EBF2F0]">
            Dra. Roberta Almeida
          </p>
          <p className="mt-1 text-xs font-body text-[#475866] dark:text-[#B2C3CC]">
            Deseja agendar uma avaliação ou tirar dúvidas sobre tratamentos? Chame no WhatsApp!
          </p>
        </div>
      )}

      <a
        href={getWhatsAppLink("Olá! Gostaria de agendar uma avaliação com a Dra. Roberta Almeida.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a clínica da Dra. Roberta Almeida no WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#173B38] dark:bg-[#6BA89E] text-white dark:text-[#0D1622] shadow-lg shadow-[#173B38]/30 transition-transform duration-300 hover:scale-110 focus:outline-none"
      >
        <span className="absolute -inset-1 animate-ping rounded-full bg-[#6BA89E]/40 duration-1000" />
        <WhatsAppIcon className="relative h-7 w-7 text-[#6BA89E] dark:text-[#0D1622]" />
      </a>
    </div>
  );
}
