import React from 'react';
import { 
  Stethoscope, 
  Feather, 
  Syringe, 
  Microscope, 
  HeartPulse, 
  Activity, 
  Sparkles, 
  Flame, 
  ScanLine, 
  Bandage, 
  FileCheck, 
  PlusCircle, 
  ArrowUpRight 
} from 'lucide-react';
import { SERVICES, getWhatsAppLink } from '../data/siteData';
import RevealOnScroll from './RevealOnScroll';

const iconMap = {
  Stethoscope,
  Feather,
  Syringe,
  Microscope,
  HeartPulse,
  Activity,
  Sparkles,
  Flame,
  ScanLine,
  Bandage,
  FileCheck,
  PlusCircle,
};

export default function ServicesGrid() {
  return (
    <section id="servicos" className="py-16 md:py-24 bg-brand-surface relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <h2 className="font-cinzel text-2xl sm:text-3xl md:text-4xl font-bold text-brand-purple-900 leading-tight">
            Serviços
          </h2>

          <p className="font-serif text-base sm:text-lg text-brand-slate-600 leading-relaxed">
            Conheça as opções de atendimento domiciliar para o seu pet.
          </p>
        </RevealOnScroll>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const IconComponent = iconMap[service.icon] || Stethoscope;
            const waLink = getWhatsAppLink(service.message);

            return (
              <RevealOnScroll key={service.id} delay={(idx % 4) * 80}>
                <div
                  className="group relative h-full bg-white rounded-2xl p-6 border border-brand-slate-100 shadow-soft hover:shadow-elevated hover:border-brand-purple-200 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5"
                >
                <div>
                  {/* Icon */}
                  <div className="flex items-center justify-start mb-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-purple-50 border border-brand-purple-100 flex items-center justify-center text-brand-purple-700 transition-colors duration-300 group-hover:bg-brand-purple-600 group-hover:text-white group-hover:border-transparent">
                      <IconComponent className="w-6 h-6 stroke-[1.8]" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-sans text-lg font-bold text-brand-purple-950 mb-2 group-hover:text-brand-purple-700 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-brand-slate-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Card Action Link */}
                <div className="pt-2 border-t border-brand-slate-100">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-purple-700 hover:text-brand-purple-900 group/link"
                  >
                    <span>Consultar serviço</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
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

