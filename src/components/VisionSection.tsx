import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Sparkles, Shield, Rocket, CheckCircle2 } from 'lucide-react';

export const VisionSection: React.FC = () => {
  return (
    <section id="vision" className="py-24 bg-slate-900/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-950/30 via-slate-950/0 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase">
              Our Vision
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Creating Technology That Enables The Future
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              At {COMPANY_INFO.name}, we believe technology should simplify business, improve experiences, and create opportunities.
            </p>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              We partner with organisations to build digital solutions that are innovative, scalable, and designed for tomorrow.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-slate-200 font-medium">Simplifying complex enterprise workflows</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-slate-200 font-medium">Delivering measurable business value</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-slate-200 font-medium">Long-term digital transformation partnership</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 p-8 sm:p-12 shadow-2xl space-y-6">
              
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-emerald-400" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  {COMPANY_INFO.legalName}
                </span>
                <h3 className="text-2xl font-bold text-white">
                  Innovate. Develop. Transform.
                </h3>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed border-t border-b border-slate-800 py-6">
                "Pearl Trinity is committed to empowering businesses across Malaysia and beyond with cutting-edge software engineering, AI innovation, and robust digital systems."
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-xs text-slate-400 block font-medium">Company Registration</span>
                  <span className="text-sm font-bold text-white font-mono mt-1 block">202501046299</span>
                  <span className="text-xs text-emerald-400 font-mono">(1647707-X)</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-xs text-slate-400 block font-medium">Location</span>
                  <span className="text-sm font-bold text-white mt-1 block">Malaysia HQ</span>
                  <span className="text-xs text-slate-400">Asia-Pacific Region</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
