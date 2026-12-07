import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { PHONE_NUMBER_DISPLAY, getWhatsAppLink } from '../data/siteData';
import RevealOnScroll from './RevealOnScroll';

export default function CtaBanner() {
  const waLink = getWhatsAppLink("Olá, Dra. Juliane! Gostaria de tirar dúvidas e consultar os serviços disponíveis na minha região.");

  return (
    <section className="py-16 md:py-24 bg-brand-surface relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <RevealOnScroll>
          <div className="relative rounded-3xl bg-gradient-to-br from-[#7b2cbf] via-[#641b9e] to-[#3c096c] text-white p-8 sm:p-12 md:p-16 shadow-2xl overflow-hidden border border-brand-purple-500/40 text-center">
            
            {/* Background ambient light effects */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-sage-400/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              
              <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white">
                Vamos cuidar do seu pet?
              </h2>

              <p className="font-serif text-base sm:text-xl text-purple-100 leading-relaxed">
                Fale com a Juliane para tirar dúvidas e consultar os serviços disponíveis na sua região.
              </p>

              {/* Prominent WhatsApp CTA Button */}
              <div className="pt-4">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 sm:py-5 rounded-2xl text-base sm:text-lg font-bold text-[#521782] bg-white hover:bg-purple-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 group"
                >
                  <MessageCircle className="w-6 h-6 text-[#25D366] group-hover:scale-110 transition-transform" />
                  <span>Falar pelo WhatsApp - {PHONE_NUMBER_DISPLAY}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#7b2cbf] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </div>

            </div>

          </div>
        </RevealOnScroll>

      </div>
    </section>
  );
}
