import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getWhatsAppLink } from '../data/siteData';
import RevealOnScroll from './RevealOnScroll';

export default function VaccinationSection() {
  const waLink = getWhatsAppLink("Olá, Dra. Juliane! Gostaria de consultar o protocolo vacinal para o meu pet.");

  return (
    <section id="vacinacao" className="py-16 md:py-24 bg-gradient-to-b from-brand-purple-50/60 via-white to-brand-surface relative overflow-hidden">
      
      {/* Decorative ambient spots */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-purple-200/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-brand-sage-100/50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          {/* Main Banner Box */}
          <div className="relative rounded-3xl bg-gradient-to-br from-brand-purple-100/70 via-white to-brand-sage-50/80 border border-brand-purple-200/80 shadow-elevated p-8 sm:p-10 md:p-14">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* Left Content */}
              <div className="lg:col-span-7 space-y-6 text-left">
                
                <h2 className="font-cinzel text-2xl sm:text-3xl md:text-4xl font-bold text-brand-purple-950 leading-tight">
                  Vacinação: prevenção com orientação para cada pet.
                </h2>

                <p className="font-serif text-base sm:text-lg text-brand-slate-700 leading-relaxed max-w-xl">
                  O protocolo vacinal considera idade, espécie, histórico e rotina. Converse com a Juliane para entender quais cuidados são indicados para o seu animal.
                </p>

                {/* CTA Button */}
                <div className="pt-4">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white brand-gradient-btn shadow-md hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
                  >
                    <span>Consultar protocolo vacinal</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>

              </div>

              {/* Right Side: Realistic 3D Pet Render with smooth floating animation */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                
                <div className="relative w-full max-w-[360px] bg-white rounded-3xl p-4 shadow-soft border border-brand-purple-100 flex flex-col items-center group transition-all duration-500 hover:shadow-elevated hover:-translate-y-1.5">
                  
                  <div className="w-full overflow-hidden rounded-2xl bg-brand-surface">
                    <img
                      src="/assets/pets-vacinacao.jpg"
                      alt="Cão e gato em renderização 3D realista simbolizando cuidado preventivo"
                      className="w-full h-auto object-cover rounded-2xl animate-float-slow transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Sub-label banner matching reference PDF style */}
                  <div className="mt-4 w-full bg-brand-purple-900 text-white py-2.5 px-4 rounded-xl text-center shadow-sm">
                    <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-brand-purple-100">
                      Cuidado preventivo no lar
                    </span>
                  </div>

                </div>

              </div>

            </div>

          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
