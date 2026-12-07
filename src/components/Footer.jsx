import React from 'react';
import { ArrowUpRight, MessageCircle, Heart, Shield } from 'lucide-react';
import { PHONE_NUMBER_DISPLAY, getWhatsAppLink } from '../data/siteData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#3c096c] text-white border-t border-[#521782] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-purple-800/80">
          
          {/* Brand Presentation */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="/assets/logo-avatar.png" 
                alt="Dra. Juliane Santos Logo" 
                className="w-12 h-12 object-contain rounded-full bg-white/15 p-1"
              />
              <div className="flex flex-col">
                <span className="font-cinzel text-xl font-bold tracking-wider text-white">
                  JULIANE SANTOS
                </span>
                <span className="font-sans text-xs font-semibold tracking-widest text-brand-sage-300 uppercase">
                  Médica Veterinária
                </span>
              </div>
            </div>

            <p className="font-serif text-sm text-purple-100 leading-relaxed max-w-sm">
              Atendimento veterinário domiciliar com foco no bem-estar, na tranquilidade e no respeito individual de cada animal.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-wider text-brand-sage-300">
              Navegação
            </h4>
            <ul className="space-y-2 text-sm text-purple-100">
              <li>
                <a href="#servicos" className="hover:text-white transition-colors">Serviços Clínicos</a>
              </li>
              <li>
                <a href="#vacinacao" className="hover:text-white transition-colors">Protocolo Vacinal</a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-white transition-colors">Como Funciona</a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-white transition-colors">Galeria de Atendimentos</a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-wider text-brand-sage-300">
              Contato Direto
            </h4>
            <p className="text-sm text-purple-100 leading-relaxed font-serif">
              Tire dúvidas ou solicite um orçamento de atendimento para sua região.
            </p>
            <div className="pt-2">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7b2cbf] hover:bg-[#9d4edd] text-sm font-semibold text-white transition-colors border border-purple-400/30 shadow-md"
              >
                <MessageCircle className="w-4 h-4 text-brand-sage-300" />
                <span>WhatsApp: {PHONE_NUMBER_DISPLAY}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex items-center justify-center sm:justify-start text-xs text-purple-200/90">
          <p>
            {currentYear} Dra. Juliane Santos | Médica Veterinária. Todos os direitos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
}
