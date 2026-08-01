import React, { useState } from 'react';
import { SOLUTIONS_DATA } from '../data/companyData';
import { Calculator, CheckCircle2, ArrowRight, Sparkles, Clock, Shield } from 'lucide-react';

interface ProjectEstimatorProps {
  onOpenConsultationWithDetails: (details: string) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({ onOpenConsultationWithDetails }) => {
  const [selectedSolution, setSelectedSolution] = useState(SOLUTIONS_DATA[0].id);
  const [projectScale, setProjectScale] = useState<'mvp' | 'standard' | 'enterprise'>('standard');
  const [timeline, setTimeline] = useState<'normal' | 'fast-track'>('normal');

  const solutionObj = SOLUTIONS_DATA.find((s) => s.id === selectedSolution) || SOLUTIONS_DATA[0];

  const getEstimatedWeeks = () => {
    let base = 6;
    if (selectedSolution === 'custom-software') base = 10;
    if (selectedSolution === 'ai-automation') base = 8;
    if (selectedSolution === 'blockchain-tech') base = 12;
    if (selectedSolution === 'web-mobile') base = 8;
    if (selectedSolution === 'cloud-solutions') base = 6;
    if (selectedSolution === 'ui-ux-design') base = 4;

    if (projectScale === 'mvp') base = Math.max(3, Math.round(base * 0.6));
    if (projectScale === 'enterprise') base = Math.round(base * 1.5);
    if (timeline === 'fast-track') base = Math.max(3, Math.round(base * 0.75));

    return `${base} - ${base + 4} Weeks`;
  };

  const getEstimatedTeam = () => {
    if (projectScale === 'mvp') return '2 - 3 Dedicated Specialists';
    if (projectScale === 'standard') return '4 - 6 Expert Engineers & Designers';
    return '7+ Senior Architects, Engineers & QA';
  };

  const handleRequestProposal = () => {
    const summary = `Project Inquiry: ${solutionObj.title} (${projectScale.toUpperCase()} scale, Timeline: ${timeline})`;
    onOpenConsultationWithDetails(summary);
  };

  return (
    <section id="estimator" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b10_1px,transparent_1px),linear-gradient(to_bottom,#1e293b10_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Plan Your Digital Solution
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Select your solution requirement and project scope to preview estimated timelines and resource allocation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 shadow-2xl">
          
          {/* Configuration Column */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Solution type */}
            <div className="space-y-4">
              <label className="text-sm font-semibold text-white uppercase tracking-wider block">
                1. Select Solution Requirement
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SOLUTIONS_DATA.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedSolution(item.id)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                      selectedSolution === item.id
                        ? 'bg-emerald-500/10 border-emerald-500 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-sm font-semibold">{item.title}</span>
                    {selectedSolution === item.id && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Project Scale */}
            <div className="space-y-4">
              <label className="text-sm font-semibold text-white uppercase tracking-wider block">
                2. Project Scope & Scale
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'mvp', title: 'MVP / Startup', desc: 'Core features & fast launch' },
                  { id: 'standard', title: 'Standard', desc: 'Full production platform' },
                  { id: 'enterprise', title: 'Enterprise', desc: 'High scale & custom integrations' },
                ].map((scale) => (
                  <button
                    key={scale.id}
                    onClick={() => setProjectScale(scale.id as any)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      projectScale === scale.id
                        ? 'bg-emerald-500/10 border-emerald-500 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-sm font-bold block mb-1">{scale.title}</span>
                    <span className="text-xs text-slate-400 block">{scale.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Timeline */}
            <div className="space-y-4">
              <label className="text-sm font-semibold text-white uppercase tracking-wider block">
                3. Desired Timeline
              </label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { id: 'normal', title: 'Standard Pace', desc: 'Thorough QA & testing' },
                  { id: 'fast-track', title: 'Fast-Track', desc: 'Dedicated accelerated sprint' },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTimeline(t.id as any)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      timeline === t.id
                        ? 'bg-emerald-500/10 border-emerald-500 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-sm font-bold block mb-1">{t.title}</span>
                    <span className="text-xs text-slate-400 block">{t.desc}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Results Summary Column */}
          <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  Estimate Summary
                </span>
                <span className="text-xs font-mono text-slate-400">Pearl Trinity Engine</span>
              </div>

              <div>
                <span className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Selected Solution</span>
                <h4 className="text-lg font-bold text-white">{solutionObj.title}</h4>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="flex items-center gap-2 text-emerald-400 mb-1">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs font-semibold uppercase">Est. Timeline</span>
                  </div>
                  <span className="text-base font-bold text-white">{getEstimatedWeeks()}</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="flex items-center gap-2 text-teal-400 mb-1">
                    <Shield className="w-4 h-4" />
                    <span className="text-xs font-semibold uppercase">Team Squad</span>
                  </div>
                  <span className="text-xs font-bold text-white mt-1 block">{getEstimatedTeam()}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-xs text-emerald-300 space-y-2">
                <div className="flex items-center gap-2 font-semibold">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>Malaysia-Based Development Standards</span>
                </div>
                <p>Includes complete architecture design, secure backend development, UI/UX polish, and deployment support.</p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800">
              <button
                onClick={handleRequestProposal}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base transition-all shadow-xl shadow-emerald-500/20 cursor-pointer"
              >
                <span>Request Custom Proposal</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
