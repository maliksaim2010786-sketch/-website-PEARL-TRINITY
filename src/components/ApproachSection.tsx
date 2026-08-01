import React from 'react';
import { APPROACH_STEPS } from '../data/companyData';
import { Search, Layout, Terminal, Rocket } from 'lucide-react';

export const ApproachSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search': return <Search className="w-6 h-6 text-emerald-400" />;
      case 'Layout': return <Layout className="w-6 h-6 text-emerald-400" />;
      case 'Terminal': return <Terminal className="w-6 h-6 text-emerald-400" />;
      case 'Rocket': return <Rocket className="w-6 h-6 text-emerald-400" />;
      default: return <Search className="w-6 h-6 text-emerald-400" />;
    }
  };

  return (
    <section id="approach" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b10_1px,transparent_1px),linear-gradient(to_bottom,#1e293b10_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase">
            Our Approach
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            From Idea To Digital Success
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            We follow a structured, collaborative methodology to transform concepts into high-impact digital solutions.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {APPROACH_STEPS.map((item, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl bg-slate-900/80 border border-slate-800 p-8 flex flex-col justify-between hover:border-emerald-500/50 transition-all group shadow-xl"
            >
              {/* Top Card Bar */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getIcon(item.icon)}
                  </div>
                  <span className="text-3xl font-extrabold text-slate-700 font-mono group-hover:text-emerald-500/40 transition-colors">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom indicator */}
              <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
                <span>Pearl Trinity Phase</span>
                <span className="text-emerald-400 font-bold">Step {item.step}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
