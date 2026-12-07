import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RollingGallery from './components/RollingGallery';
import ServicesGrid from './components/ServicesGrid';
import HomeBenefits from './components/HomeBenefits';
import HowItWorks from './components/HowItWorks';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-surface font-sans antialiased text-brand-slate-900 selection:bg-brand-purple-200 selection:text-brand-purple-900">
      {/* Sticky Header */}
      <Navbar />

      {/* Main Page Sections */}
      <main className="flex-grow">
        {/* 1. Apresentação da Dra. Juliane */}
        <Hero />

        {/* 2. Galeria de atendimentos */}
        <RollingGallery />

        {/* 3. Serviços */}
        <ServicesGrid />

        {/* 4. Benefícios do atendimento domiciliar */}
        <HomeBenefits />

        {/* 5. Como funciona */}
        <HowItWorks />

        {/* 6. Chamada para contato */}
        <CtaBanner />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
