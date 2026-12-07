import React from 'react';
import { Home, HeartHandshake, Compass } from 'lucide-react';
import { HOME_BENEFITS } from '../data/siteData';
import RevealOnScroll from './RevealOnScroll';

const iconMap = {
  Home,
  HeartHandshake,
  Compass
};

export default function HomeBenefits() {
  return (
    <section id="beneficios" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <h2 className="font-cinzel text-2xl sm:text-3xl md:text-4xl font-bold text-brand-purple-900 leading-tight">
            O atendimento no ambiente do seu pet.
          </h2>

          <p className="font-serif text-base sm:text-lg text-brand-slate-600 leading-relaxed">
            Uma proposta de cuidado que considera o bem-estar do animal e a rotina da família.
          </p>
        </RevealOnScroll>

        {/* 3 Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {HOME_BENEFITS.map((benefit, index) => {
            const Icon = iconMap[benefit.icon] || Home;

            return (
              <RevealOnScroll key={index} delay={index * 120}>
                <div
                  className="h-full bg-brand-surface rounded-2xl p-8 border border-brand-slate-100 shadow-soft hover:shadow-elevated transition-all duration-300 flex flex-col items-start hover:-translate-y-1.5"
                >
                <div className="w-12 h-12 rounded-xl bg-brand-purple-100 text-brand-purple-700 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 stroke-[1.8]" />
                </div>

                <h3 className="font-cinzel text-xl font-bold text-brand-purple-950 mb-3">
                  {benefit.title}
                </h3>

                <p className="font-serif text-sm text-brand-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
              </RevealOnScroll>
            );
          })}
        </div>

      </div>
    </section>
  );
}

