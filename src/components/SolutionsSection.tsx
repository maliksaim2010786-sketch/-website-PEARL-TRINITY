import React, { useState } from 'react';
import { SOLUTIONS_DATA } from '../data/companyData';
import { SolutionItem } from '../types';
import { Code, Smartphone, Cpu, Cloud, ShieldCheck, Palette, CheckCircle2, ArrowRight } from 'lucide-react';

interface SolutionsSectionProps {
  onSelectSolution: (solution: SolutionItem) => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onSelectSolution }) => {
  const [activeTab, setActiveTab] = useState<string>(SOLUTIONS_DATA[0].id);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return <Code className="w-6 h-6 text-emerald-400" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-emerald-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-emerald-400" />;
      case 'Cloud': return <Cloud className="w-6 h-6 text-emerald-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-emerald-400" />;
      case 'Palette': return <Palette className="w-6 h-6 text-emerald-400" />;
      default: return <Code className="w-6 h-6 text-emerald-400" />;
    }
  };

  const currentSolution = SOLUTIONS_DATA.find((s) => s.id === activeTab) || SOLUTIONS_DATA[0];

  return (
    <section id="solutions" className="py-24 bg-slate-900/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-950/20 via-slate-950/0 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase">
            Our Solutions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Comprehensive Technology & Software Solutions
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            From custom enterprise platforms to intelligent AI automation, we design and develop robust solutions tailored to your business growth.
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {SOLUTIONS_DATA.map((item) => {
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 font-semibold'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                }`}
              >
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Solution Display Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 shadow-2xl">
          <div className="lg:col-span-7 space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              {getIcon(currentSolution.icon)}
            </div>

            <div className="space-y-3">
              <span className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                {currentSolution.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {currentSolution.title}
              </h3>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                {currentSolution.description}
              </p>
            </div>

            <div className="pt-2 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Key Offerings & Capabilities:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentSolution.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-200">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => onSelectSolution(currentSolution)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition-all shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                <span>Inquire About {currentSolution.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-950 border border-slate-800/80 rounded-xl p-6 sm:p-8 space-y-6">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase border-b border-slate-800 pb-4">
              Why Pearl Trinity for {currentSolution.category}?
            </h4>
            
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</div>
                <div>
                  <strong className="text-white block font-semibold">Custom Architecture</strong>
                  <span>Engineered specifically for your business logic and operational scale.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</div>
                <div>
                  <strong className="text-white block font-semibold">Security & Performance</strong>
                  <span>Built with rigorous security standards and lightning-fast responsiveness.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</div>
                <div>
                  <strong className="text-white block font-semibold">End-to-End Support</strong>
                  <span>From initial design consultation to production deployment and maintenance.</span>
                </div>
              </li>
            </ul>

            <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20 text-xs text-emerald-300">
              Ready to transform your business infrastructure? Talk with our Malaysia technology experts today.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
