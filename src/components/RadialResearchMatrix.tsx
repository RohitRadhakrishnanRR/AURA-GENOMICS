import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, ShieldCheck, ArrowRight, Activity } from 'lucide-react';
import { DomainModel3D } from './DomainModel3D';

export const RadialResearchMatrix: React.FC = () => {
  const [activeDomain, setActiveDomain] = useState<number>(4);

  const domains = [
    {
      id: 1,
      name: 'Agrigenomics',
      category: 'Agricultural Genomics',
      stats: '14 Patents • 99.4% Drought Resilience',
      description: 'Designing climate-resilient crop genomes and synthetic nitrogen-fixing bacterial strains to eliminate chemical fertilizer dependency.',
    },
    {
      id: 2,
      name: 'Microbiology',
      category: 'Synthetic Microbiome',
      stats: '82 Engineered Strains • 0.45 Å Stability',
      description: 'Rewiring human gut microbiome consortia to express anti-inflammatory therapeutic peptides in-vivo.',
    },
    {
      id: 3,
      name: 'Oncology & Cancer',
      category: 'Immuno-Oncology',
      stats: '99.94% Binding Affinity • 4.2 Months Phase I',
      description: 'Pioneering neo-antigen target prediction and engineered CAR-T cell receptor folding with zero off-target toxicity.',
    },
    {
      id: 4,
      name: 'Complex Diseases',
      category: 'Polygenic Genomics',
      stats: '4.2M Samples • Polygenic Risk Modeling',
      description: 'Mapping multi-locus genetic risk networks across Parkinson’s, Alzheimer’s, and type-2 diabetes patient cohorts.',
    },
    {
      id: 5,
      name: 'Cellular & Molecular',
      category: 'Single-Cell Transcriptomics',
      stats: '100k Cells / Assay • Sub-Angstrom Resolution',
      description: 'Profiling 3D chromatin conformation and live RNA transcription dynamics in primary human stem cell lines.',
    },
  ];

  const current = domains.find((d) => d.id === activeDomain) || domains[3];

  return (
    <section className="relative py-28 bg-[#030712] overflow-hidden">
      
      {/* Background Soft Orbs */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] rounded-full bg-sky-500/10 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 pill-deeppiction shadow-md">
            <Compass className="w-3.5 h-3.5 text-sky-400" />
            <span>RESEARCH FOCUS AREAS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            Discovering the Future of <br />
            <span className="text-gradient-sky">Genomics & Molecular Intelligence</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light">
            Discovering molecular solutions across oncology, agrigenomics, microbiome, and polygenic diseases.
          </p>
        </div>

        {/* Clean Modern Domain Matrix Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Domain Selector List */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-mono text-slate-400 block uppercase px-2 mb-2">
              Select Research Locus
            </span>
            {domains.map((domain) => {
              const isSelected = activeDomain === domain.id;
              return (
                <button
                  key={domain.id}
                  onClick={() => setActiveDomain(domain.id)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 flex items-center justify-between border ${
                    isSelected
                      ? 'glass-panel border-sky-400/80 bg-slate-900/90 shadow-[0_0_30px_rgba(2,132,199,0.25)] scale-[1.02]'
                      : 'bg-slate-950/80 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-3 h-3 rounded-full flex items-center justify-center ${
                        isSelected ? 'bg-sky-400 ring-4 ring-sky-400/20' : 'bg-slate-700'
                      }`}
                    />
                    <div>
                      <h4 className="text-sm font-display font-bold text-white">
                        {domain.name}
                      </h4>
                      <p className="text-xs font-mono text-slate-400">
                        {domain.category}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-xs font-mono px-2.5 py-1 rounded-full ${
                      isSelected
                        ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                        : 'text-slate-500'
                    }`}
                  >
                    0{domain.id}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Selected Domain Interactive Dashboard */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="glass-panel p-8 sm:p-10 rounded-3xl border border-sky-400/30 bg-slate-950/95 space-y-6 shadow-2xl overflow-hidden relative"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30 font-semibold">
                    {current.category}
                  </span>
                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> VERIFIED TARGET LOCUS
                  </span>
                </div>

                {/* 3D WebGL Graphic Model Viewport */}
                <DomainModel3D domainId={current.id} className="w-full" />

                <div className="space-y-3">
                  <h3 className="text-2xl font-display font-bold text-white">
                    {current.name} Domain
                  </h3>
                  <p className="text-slate-200 text-sm font-light leading-relaxed">
                    {current.description}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1 font-mono text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-sky-400" /> Domain Benchmark Telemetry
                  </span>
                  <span className="text-sky-300 font-bold block text-sm">{current.stats}</span>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">Target ID: LOCUS-0{current.id}</span>
                  <a
                    href="#pipeline"
                    className="px-4 py-2 rounded-xl text-xs font-mono font-semibold text-white bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 flex items-center gap-1.5 transition-colors"
                  >
                    <span>Inspect Pipeline</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
