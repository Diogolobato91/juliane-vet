import React from 'react';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../data/siteData';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-20">
      {/* Background ambient decorative blurs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-purple-200/40 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-brand-sage-200/50 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col text-left space-y-6">
            
            {/* Eyebrow */}
            <div className="self-start">
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-brand-purple-700 uppercase font-sans">
                Dra. Juliane Santos | Médica Veterinária
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-cinzel text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-brand-purple-900 leading-[1.2] tracking-tight">
              Atendimento veterinário domiciliar para{' '}
              <span className="text-brand-sage-700">
                cães, gatos e pets não convencionais.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="font-serif text-lg sm:text-xl text-brand-slate-700 leading-relaxed max-w-2xl">
              Cuidado individualizado no conforto e na segurança da sua casa.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base font-semibold text-white brand-gradient-btn shadow-md hover:shadow-glow transition-all duration-300 active:scale-95"
              >
                <span>Conheça os serviços</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </a>

              <a
                href={getWhatsAppLink("Olá, Dra. Juliane! Gostaria de agendar um atendimento domiciliar para o meu pet.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base font-semibold text-brand-purple-900 bg-brand-purple-50 hover:bg-brand-purple-100 border border-brand-purple-200 transition-all duration-300 active:scale-95 shadow-sm"
              >
                <MessageCircle className="w-5 h-5 text-brand-purple-600" />
                <span>Fale pelo WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: Dra. Juliane Photo */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="absolute inset-0 max-w-[380px] max-h-[440px] m-auto rounded-3xl bg-gradient-to-tr from-brand-purple-200/50 via-brand-sage-100/60 to-brand-sand-100/50 filter blur-2xl transform scale-105 pointer-events-none" />

            <div className="relative w-full max-w-[340px] sm:max-w-[370px] bg-white p-3 rounded-3xl shadow-elevated border border-brand-purple-100 transition-transform duration-500 hover:-translate-y-1 group">
              <div className="overflow-hidden rounded-2xl aspect-[4/5] bg-brand-purple-50">
                <img
                  src="/assets/dra-juliane.jpg"
                  alt="Dra. Juliane Santos - Médica Veterinária"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
