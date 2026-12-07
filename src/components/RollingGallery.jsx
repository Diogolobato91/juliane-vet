import React from 'react';
import { Camera } from 'lucide-react';
import { GALLERY_PLACEHOLDERS } from '../data/siteData';
import RevealOnScroll from './RevealOnScroll';

export default function RollingGallery() {
  // Duplicate items for seamless infinite marquee loop
  const duplicatedItems = [...GALLERY_PLACEHOLDERS, ...GALLERY_PLACEHOLDERS];

  return (
    <section id="galeria" className="py-16 md:py-24 bg-white relative overflow-hidden border-t border-brand-slate-100">
      
      {/* Background ambient accents */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-brand-sand-100/40 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-brand-purple-100/30 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        
        {/* Section Header */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="font-cinzel text-2xl sm:text-3xl md:text-4xl font-bold text-brand-purple-900 leading-tight">
            Cuidado veterinário no conforto do lar
          </h2>

          <p className="font-serif text-base sm:text-lg text-brand-slate-600 leading-relaxed">
            Veja alguns momentos de atendimento e cuidado com cada pet.
          </p>
        </RevealOnScroll>

      </div>

      {/* Infinite Rolling Track (Continuous 24/7 loop) */}
      <div className="relative w-full overflow-hidden py-4">
        
        {/* Left & Right gradient fade masks */}
        <div className="absolute top-0 left-0 h-full w-12 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 h-full w-12 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 w-max animate-marquee">
          {duplicatedItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="w-[280px] sm:w-[320px] md:w-[360px] h-[300px] flex-shrink-0 rounded-2xl bg-gradient-to-b from-brand-sand-50/90 to-brand-sand-100/60 border-2 border-dashed border-brand-sand-300 p-5 flex flex-col justify-between shadow-soft transition-all duration-300 hover:shadow-elevated hover:border-brand-purple-400 group"
            >
              {/* Card Center: "FOTOS AQUI" Stylized Frame */}
              <div className="my-auto text-center flex flex-col items-center justify-center p-6 rounded-xl bg-white/80 border border-brand-sand-200/80 group-hover:bg-white group-hover:border-brand-purple-300 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl bg-brand-purple-100/70 border border-brand-purple-200 flex items-center justify-center text-brand-purple-700 mb-3 group-hover:scale-110 group-hover:bg-brand-purple-600 group-hover:text-white transition-all duration-300 shadow-sm">
                  <Camera className="w-7 h-7 stroke-[1.8]" />
                </div>

                <span className="font-cinzel text-lg sm:text-xl font-bold tracking-wider text-brand-purple-900 group-hover:text-brand-purple-700 transition-colors uppercase">
                  Fotos Aqui
                </span>

                <span className="text-[11px] text-brand-slate-500 mt-1 font-sans">
                  Espaço para foto do paciente
                </span>
              </div>

              {/* Card Bottom: Context Note */}
              <div className="bg-white/90 rounded-xl p-3 border border-brand-sand-100">
                <p className="text-xs font-semibold text-brand-slate-800 leading-snug line-clamp-1">
                  {item.title}
                </p>
                <p className="text-[11px] text-brand-slate-500 mt-0.5 font-serif line-clamp-1">
                  {item.note}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
