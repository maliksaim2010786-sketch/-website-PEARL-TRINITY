import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Shield, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-bold text-white font-sans tracking-tight">
                  {COMPANY_INFO.name}
                </span>
                <span className="text-xs text-emerald-400 font-semibold tracking-wider uppercase block">
                  SDN. BHD.
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {COMPANY_INFO.tagline}. Helping businesses transform ideas into powerful digital experiences.
            </p>

            <div className="space-y-1 text-xs text-slate-400 font-mono">
              <p>Registration No.: <span className="text-white font-bold">{COMPANY_INFO.regNo}</span></p>
              <p>Location: <span className="text-white font-bold">{COMPANY_INFO.country}</span></p>
              <p>Email: <a href={`mailto:${COMPANY_INFO.email}`} className="text-emerald-400 hover:underline">{COMPANY_INFO.email}</a></p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-white tracking-wider uppercase">Solutions</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#solutions" className="hover:text-emerald-400 transition-colors">Custom Software</a></li>
              <li><a href="#solutions" className="hover:text-emerald-400 transition-colors">Web & Mobile Apps</a></li>
              <li><a href="#solutions" className="hover:text-emerald-400 transition-colors">AI & Automation</a></li>
              <li><a href="#solutions" className="hover:text-emerald-400 transition-colors">Cloud Solutions</a></li>
              <li><a href="#solutions" className="hover:text-emerald-400 transition-colors">Blockchain & Web3</a></li>
              <li><a href="#solutions" className="hover:text-emerald-400 transition-colors">UI/UX Design</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-white tracking-wider uppercase">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#approach" className="hover:text-emerald-400 transition-colors">Our Approach</a></li>
              <li><a href="#why-us" className="hover:text-emerald-400 transition-colors">Why Choose Us</a></li>
              <li><a href="#industries" className="hover:text-emerald-400 transition-colors">Industries</a></li>
              <li><a href="#vision" className="hover:text-emerald-400 transition-colors">Our Vision</a></li>
              <li><a href="#estimator" className="hover:text-emerald-400 transition-colors">Project Estimator</a></li>
            </ul>
          </div>

          {/* Philosophy & CTA */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-white tracking-wider uppercase">Philosophy</h4>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block">
                Innovate. Develop. Transform.
              </span>
              <p className="text-xs text-slate-400">
                Building digital solutions designed for tomorrow.
              </p>
            </div>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-emerald-400 transition-colors pt-2 cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Malaysia Technology Solutions Company</span>
            <span>•</span>
            <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-emerald-400 transition-colors">{COMPANY_INFO.email}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
