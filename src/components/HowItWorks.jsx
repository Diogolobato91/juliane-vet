import React from 'react';
import { MessageSquareText, MapPin, CalendarClock, Home } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/siteData';
import RevealOnScroll from './RevealOnScroll';

const iconMap = {
  MessageSquareText,
  MapPin,
  CalendarClock,
  Home
};

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-16 md:py-24 bg-brand-surface relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <h2 className="font-cinzel text-2xl sm:text-3xl md:text-4xl font-bold text-brand-purple-900 leading-tight">
            Como funciona o atendimento?
          </h2>

          <p className="font-serif text-base sm:text-lg text-brand-slate-600 leading-relaxed">
            Do primeiro contato à orientação veterinária completa.
          </p>
        </RevealOnScroll>

        {/* 4 Steps Timeline / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const Icon = iconMap[step.icon] || MessageSquareText;

            return (
              <RevealOnScroll key={index} delay={index * 100}>
                <div
                  className="relative h-full bg-white rounded-2xl p-6 border border-brand-slate-100 shadow-soft hover:shadow-elevated transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
                >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-cinzel text-2xl font-bold text-brand-purple-600">
                      {step.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-brand-purple-50 text-brand-purple-700 flex items-center justify-center transition-colors group-hover:bg-brand-purple-600 group-hover:text-white">
                      <Icon className="w-5 h-5 stroke-[1.8]" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-sans text-base font-bold text-brand-purple-950 mb-2">
                    {step.title}
                  </h3>
                </div>

                {/* Subtle bottom indicator */}
                <div className="mt-6 pt-3 border-t border-brand-slate-50 flex items-center text-[11px] font-medium text-brand-slate-400">
                  <span>Passo {step.step} de 04</span>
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

