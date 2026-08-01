import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Shield } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 shadow-lg py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-md shadow-emerald-900/30 group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white font-sans flex items-center gap-1.5">
                {COMPANY_INFO.name}
              </span>
              <span className="text-xs text-emerald-400 font-medium tracking-wider uppercase block">
                SDN. BHD.
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('solutions')}
              className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              Solutions
            </button>
            <button
              onClick={() => scrollToSection('approach')}
              className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              Our Approach
            </button>
            <button
              onClick={() => scrollToSection('why-us')}
              className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              Why Choose Us
            </button>
            <button
              onClick={() => scrollToSection('industries')}
              className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              Industries
            </button>
            <button
              onClick={() => scrollToSection('vision')}
              className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              Vision
            </button>
            <button
              onClick={() => scrollToSection('estimator')}
              className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              Estimator
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 cursor-pointer"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 pb-6 border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl rounded-2xl px-4 shadow-2xl">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('solutions')}
                className="text-left py-2 text-base font-medium text-slate-200 hover:text-emerald-400"
              >
                Solutions
              </button>
              <button
                onClick={() => scrollToSection('approach')}
                className="text-left py-2 text-base font-medium text-slate-200 hover:text-emerald-400"
              >
                Our Approach
              </button>
              <button
                onClick={() => scrollToSection('why-us')}
                className="text-left py-2 text-base font-medium text-slate-200 hover:text-emerald-400"
              >
                Why Choose Us
              </button>
              <button
                onClick={() => scrollToSection('industries')}
                className="text-left py-2 text-base font-medium text-slate-200 hover:text-emerald-400"
              >
                Industries
              </button>
              <button
                onClick={() => scrollToSection('vision')}
                className="text-left py-2 text-base font-medium text-slate-200 hover:text-emerald-400"
              >
                Vision
              </button>
              <button
                onClick={() => scrollToSection('estimator')}
                className="text-left py-2 text-base font-medium text-slate-200 hover:text-emerald-400"
              >
                Project Estimator
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-left py-2 text-base font-medium text-slate-200 hover:text-emerald-400"
              >
                Contact
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-500 text-slate-950 font-semibold text-sm shadow-lg shadow-emerald-500/20"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
