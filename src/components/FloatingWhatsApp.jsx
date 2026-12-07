import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { getWhatsAppLink } from '../data/siteData';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show friendly tooltip after 4 seconds to encourage interaction without being aggressive
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end">
      
      {/* Friendly Tooltip Pill */}
      {showTooltip && (
        <div className="mb-3 bg-white/95 backdrop-blur-md text-brand-slate-800 text-xs sm:text-sm font-medium py-2.5 px-4 rounded-2xl shadow-elevated border border-brand-purple-100 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-[260px]">
          <span>Olá! Posso ajudar com o agendamento do seu pet?</span>
          <button 
            onClick={() => setShowTooltip(false)}
            className="text-brand-slate-400 hover:text-brand-slate-600 p-0.5 rounded-full"
            aria-label="Fechar aviso"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Button */}
      <a
        href={getWhatsAppLink("Olá, Dra. Juliane! Gostaria de tirar dúvidas e agendar uma consulta domiciliar para meu pet.")}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-green-400/40"
        aria-label="Falar com Dra. Juliane pelo WhatsApp"
      >
        {/* Pulsing ring indicator */}
        <span className="absolute -inset-1 rounded-full bg-green-500 opacity-40 animate-ping pointer-events-none" />

        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-current stroke-none" />
      </a>

    </div>
  );
}

