import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { CATEGORIES, getWhatsAppLink } from '../data/siteData';
import RevealOnScroll from './RevealOnScroll';

export default function CategoryCare() {
  return (
    <section className="py-16 md:py-24 bg-white border-y border-brand-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <h2 className="font-cinzel text-2xl sm:text-3xl md:text-4xl font-bold text-brand-purple-900 leading-tight">
            Um cuidado que considera cada necessidade.
          </h2>

          <p className="font-serif text-base sm:text-lg text-brand-slate-600 leading-relaxed">
            Os atendimentos são definidos de acordo com a avaliação clínica, o histórico e as características de cada animal.
          </p>
        </RevealOnScroll>

        {/* 3 Categories Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {CATEGORIES.map((cat, index) => {
            const isHighlight = cat.highlighted;
            const waLink = getWhatsAppLink(cat.message);

            return (
              <RevealOnScroll key={index} delay={index * 120} className="h-full">
                <div
                  className={`relative h-full rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                    isHighlight
                      ? 'bg-gradient-to-b from-brand-purple-50/80 to-white border-2 border-brand-purple-600 shadow-elevated md:-translate-y-2'
                      : 'bg-brand-surface border border-brand-slate-200/80 shadow-soft hover:shadow-md'
                  }`}
                >
                {isHighlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-purple-600 text-white text-[11px] font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-sm whitespace-nowrap text-center">
                    Recomendado & Essencial
                  </div>
                )}

                <div>
                  <span className="text-xs font-bold tracking-wider text-brand-purple-700 uppercase">
                    {cat.category}
                  </span>

                  <h3 className="font-cinzel text-2xl font-bold text-brand-purple-950 mt-1 mb-3">
                    {cat.title}
                  </h3>

                  <p className="text-sm text-brand-slate-600 leading-relaxed mb-6 font-serif">
                    {cat.description}
                  </p>

                  <div className="space-y-3 mb-8 pt-4 border-t border-brand-slate-200/60">
                    {cat.items.map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-brand-sage-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-brand-sage-700">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </div>
                        <span className="text-sm text-brand-slate-700 font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                      isHighlight
                        ? 'text-white brand-gradient-btn shadow-md hover:shadow-glow'
                        : 'text-brand-purple-900 bg-white hover:bg-brand-purple-50 border border-brand-purple-200 shadow-sm'
                    }`}
                  >
                    <span>{cat.actionText}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

      </div>
    </section>
  );
}

