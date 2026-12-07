import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../data/siteData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass-nav border-b border-brand-slate-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-brand-purple-500 rounded-lg p-1">
            <img 
              src="/assets/logo-avatar.png" 
              alt="Dra. Juliane Santos - Médica Veterinária" 
              className="h-12 w-12 object-contain rounded-full border border-brand-purple-200 shadow-sm transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-cinzel text-lg font-bold text-brand-purple-900 tracking-wide leading-tight">
                JULIANE SANTOS
              </span>
              <span className="font-sans text-[11px] font-medium tracking-widest text-brand-slate-500 uppercase">
                Médica Veterinária
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="#galeria" 
              className="text-sm font-medium text-brand-slate-700 hover:text-brand-purple-700 transition-colors duration-200"
            >
              Galeria
            </a>
            <a 
              href="#servicos" 
              className="text-sm font-medium text-brand-slate-700 hover:text-brand-purple-700 transition-colors duration-200"
            >
              Serviços
            </a>
            <a 
              href="#beneficios" 
              className="text-sm font-medium text-brand-slate-700 hover:text-brand-purple-700 transition-colors duration-200"
            >
              Benefícios
            </a>
            <a 
              href="#como-funciona" 
              className="text-sm font-medium text-brand-slate-700 hover:text-brand-purple-700 transition-colors duration-200"
            >
              Como funciona
            </a>
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white brand-gradient-btn shadow-md hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Fale com a Juliane</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center p-2.5 rounded-full bg-brand-purple-600 text-white shadow-sm"
              aria-label="Falar pelo WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2.5 rounded-lg text-brand-slate-700 hover:text-brand-purple-700 hover:bg-brand-purple-50 focus:outline-none focus:ring-2 focus:ring-brand-purple-500"
              aria-expanded={mobileMenuOpen}
              aria-label="Abrir menu de navegação"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-brand-slate-100 bg-white/95 backdrop-blur-lg px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-2">
            <a
              href="#galeria"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-base font-medium text-brand-slate-800 hover:bg-brand-purple-50 hover:text-brand-purple-700 transition-colors"
            >
              Galeria
            </a>
            <a
              href="#servicos"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-base font-medium text-brand-slate-800 hover:bg-brand-purple-50 hover:text-brand-purple-700 transition-colors"
            >
              Serviços
            </a>
            <a
              href="#beneficios"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-base font-medium text-brand-slate-800 hover:bg-brand-purple-50 hover:text-brand-purple-700 transition-colors"
            >
              Benefícios
            </a>
            <a
              href="#como-funciona"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-base font-medium text-brand-slate-800 hover:bg-brand-purple-50 hover:text-brand-purple-700 transition-colors"
            >
              Como funciona
            </a>
          </nav>
          
          <div className="pt-2 border-t border-brand-slate-100">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-semibold text-white brand-gradient-btn shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Fale com a Juliane no WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

