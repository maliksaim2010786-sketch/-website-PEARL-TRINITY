import React from 'react';
import { WHY_CHOOSE_US } from '../data/companyData';
import { Layers, Zap, TrendingUp, Lock, HeartHandshake } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-6 h-6 text-emerald-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-emerald-400" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-emerald-400" />;
      case 'Lock': return <Lock className="w-6 h-6 text-emerald-400" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-emerald-400" />;
      default: return <Layers className="w-6 h-6 text-emerald-400" />;
    }
  };

  return (
    <section id="why-us" className="py-24 bg-slate-900/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-teal-950/20 via-slate-950/0 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase">
            Why Choose Pearl Trinity
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technology Solutions Designed Around Your Business
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            We partner with organisations to deliver reliable, secure, and future-proof digital capabilities.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-900 border border-slate-800 p-8 flex flex-col justify-between hover:border-emerald-500/40 transition-all shadow-xl group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIcon(item.icon)}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase">
                <span>Pearl Trinity Advantage</span>
              </div>
            </div>
          ))}

          {/* Extra card for Malaysia & Registration */}
          <div className="rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-950 border border-emerald-500/30 p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center mb-6 text-slate-950">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Malaysia-Based Excellence
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Registered entity in Malaysia (Reg No: 202501046299 / 1647707-X) delivering world-class software solutions locally and internationally.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-emerald-500/20 flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase">
              <span>Trusted Technology Partner</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
