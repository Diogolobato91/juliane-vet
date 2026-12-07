import React from 'react';
import { Home, Heart, ShieldPlus } from 'lucide-react';

export default function HighlightsBar() {
  const items = [
    {
      icon: Home,
      text: 'Atendimento domiciliar'
    },
    {
      icon: Heart,
      text: 'Cães, gatos e pets não convencionais'
    },
    {
      icon: ShieldPlus,
      text: 'Cuidado individualizado'
    }
  ];

  return (
    <section className="w-full bg-brand-purple-900 text-white py-4 sm:py-5 border-y border-brand-purple-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 items-center text-center">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index} 
                className="flex items-center justify-center gap-3 px-4 py-1.5 transition-transform duration-200 hover:scale-105"
              >
                <div className="w-8 h-8 rounded-full bg-brand-purple-800/80 border border-brand-purple-700/60 flex items-center justify-center text-brand-sage-300">
                  <Icon className="w-4 h-4 text-brand-sage-400" />
                </div>
                <span className="text-sm sm:text-base font-medium tracking-wide text-brand-purple-50">
                  {item.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

