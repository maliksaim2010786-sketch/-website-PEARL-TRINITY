import React from 'react';
import { INDUSTRIES_SUPPORTED } from '../data/companyData';
import { Server, DollarSign, Activity, ShoppingBag, Briefcase, Factory, Sparkles } from 'lucide-react';

export const IndustriesSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Server': return <Server className="w-5 h-5 text-emerald-400" />;
      case 'DollarSign': return <DollarSign className="w-5 h-5 text-emerald-400" />;
      case 'Activity': return <Activity className="w-5 h-5 text-emerald-400" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5 text-emerald-400" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-emerald-400" />;
      case 'Factory': return <Factory className="w-5 h-5 text-emerald-400" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-emerald-400" />;
      default: return <Server className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="industries" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b10_1px,transparent_1px),linear-gradient(to_bottom,#1e293b10_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase">
            Industries We Support
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Empowering Diverse Sectors with Advanced Tech
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            We provide specialized technology solutions for organisations across multiple industries.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES_SUPPORTED.map((industry, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-slate-900/80 border border-slate-800 p-6 flex flex-col justify-between hover:border-emerald-500/40 transition-all shadow-lg group"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {getIcon(industry.icon)}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {industry.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {industry.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 text-xs font-medium text-emerald-400">
                Tailored Digital Solutions
              </div>
            </div>
          ))}

          {/* Call to action card inside industries */}
          <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 p-6 flex flex-col justify-between shadow-xl text-slate-950">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider block mb-2 opacity-80">
                Custom Sector?
              </span>
              <h3 className="text-lg font-extrabold mb-2">
                Have a Unique Industry Challenge?
              </h3>
              <p className="text-xs sm:text-sm font-medium opacity-90 leading-relaxed">
                We adapt our software development expertise to solve complex operational challenges across any business sector.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-950/20 text-xs font-bold uppercase">
              Consult Our Engineers
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
