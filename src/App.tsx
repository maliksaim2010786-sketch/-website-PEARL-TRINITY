import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SolutionsSection } from './components/SolutionsSection';
import { ApproachSection } from './components/ApproachSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { IndustriesSection } from './components/IndustriesSection';
import { VisionSection } from './components/VisionSection';
import { ProjectEstimator } from './components/ProjectEstimator';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { SolutionItem } from './types';

export default function App() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationNote, setConsultationNote] = useState('');

  const handleOpenConsultation = () => {
    setConsultationNote('');
    setConsultationOpen(true);
  };

  const handleOpenConsultationWithDetails = (details: string) => {
    setConsultationNote(details);
    setConsultationOpen(true);
  };

  const handleSelectSolution = (solution: SolutionItem) => {
    setConsultationNote(`Inquiry regarding ${solution.title} (${solution.category})`);
    setConsultationOpen(true);
  };

  const handleExplore = () => {
    const el = document.getElementById('solutions');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      <Navbar onOpenConsultation={handleOpenConsultation} />
      
      <main>
        <Hero 
          onOpenConsultation={handleOpenConsultation} 
          onExplore={handleExplore} 
        />
        
        <SolutionsSection 
          onSelectSolution={handleSelectSolution} 
        />
        
        <ApproachSection />
        
        <WhyChooseUs />
        
        <IndustriesSection />
        
        <VisionSection />
        
        <ProjectEstimator 
          onOpenConsultationWithDetails={handleOpenConsultationWithDetails} 
        />
        
        <ContactSection />
      </main>

      <Footer />

      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        initialNote={consultationNote}
      />
    </div>
  );
}
