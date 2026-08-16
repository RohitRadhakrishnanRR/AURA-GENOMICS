import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Sparkles, Dna, Activity, ShieldCheck, ArrowRight, Layers } from 'lucide-react';

export const RadialResearchMatrix: React.FC = () => {
  const [activeDomain, setActiveDomain] = useState<number>(3);

  const domains = [
    {
      id: 1,
      name: 'Agrigenomics',
      angle: -110,
      radius: 200,
      category: 'Agricultural Genomics',
      stats: '14 Patents • 99.4% Drought Resilience',
      description: 'Designing climate-resilient crop genomes and synthetic nitrogen-fixing bacterial strains to eliminate chemical fertilizer dependency.',
      image: '/images/agrigenomics.jpg',
    },
    {
      id: 2,
      name: 'Microbiology',
      angle: -50,
      radius: 210,
      category: 'Synthetic Microbiome',
      stats: '82 Engineered Strains • 0.45 Å Stability',
      description: 'Rewiring human gut microbiome consortia to express anti-inflammatory therapeutic peptides in-vivo.',
      image: '/images/microbiology.jpg',
    },
    {
      id: 3,
      name: 'Oncology & Cancer',
      angle: 0,
      radius: 220,
      category: 'Immuno-Oncology',
      stats: '99.94% Binding Affinity • 4.2 Months Phase I',
      description: 'Pioneering neo-antigen target prediction and engineered CAR-T cell receptor folding with zero off-target toxicity.',
      image: '/images/oncology.jpg',
    },
    {
      id: 4,
      name: 'Complex Diseases',
      angle: 50,
      radius: 210,
      category: 'Polygenic Genomics',
      stats: '4.2M Samples • Polygenic Risk Modeling',
      description: 'Mapping multi-locus genetic risk networks across Parkinson’s, Alzheimer’s, and type-2 diabetes patient cohorts.',
      image: '/images/spatial_architecture.jpg',
    },
    {
      id: 5,
      name: 'Cellular & Molecular',
      angle: 110,
      radius: 200,
      category: 'Single-Cell Transcriptomics',
      stats: '100k Cells / Assay • Sub-Angstrom Resolution',
      description: 'Profiling 3D chromatin conformation and live RNA transcription dynamics in primary human stem cell lines.',
      image: '/images/drug_distribution.jpg',
    },
  ];

  const current = domains.find((d) => d.id === activeDomain) || domains[2];

  return (
    <section className="relative py-32 bg-gradient-to-b from-[#060914] via-[#1A2645] via-[#85A2DE]/30 to-[#060914] overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 pill-deeppiction shadow-md">
            <Compass className="w-3.5 h-3.5 text-indigo-300" />
            <span>RADIAL DOMAIN MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            Discovering the Future of <br />
            <span className="text-gradient-sky">Genomics & Molecular Intelligence</span>
          </h2>
          <p className="text-slate-200 text-sm sm:text-base font-light">
            Interactive scientific domain map. Click any node to inspect locus parameters and computational stats.
          </p>
        </div>

        {/* Radial Interactive Display Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Radial Diagram Visual */}
          <div className="lg:col-span-7 glass-panel p-10 sm:p-14 rounded-3xl border border-white/20 bg-slate-950/85 relative min-h-[540px] flex items-center justify-center overflow-hidden shadow-2xl">
            
            {/* Concentric Circles Background */}
            <div className="absolute w-[440px] h-[440px] rounded-full border border-indigo-400/20 pointer-events-none" />
            <div className="absolute w-[320px] h-[320px] rounded-full border border-indigo-400/15 pointer-events-none" />
            <div className="absolute w-[200px] h-[200px] rounded-full border border-indigo-400/10 pointer-events-none" />

            {/* Central Node */}
            <div className="relative z-20 w-28 h-28 rounded-full bg-gradient-to-br from-indigo-600/40 via-purple-600/30 to-slate-950 border border-indigo-400/60 flex flex-col items-center justify-center text-center shadow-[0_0_50px_rgba(128,157,255,0.4)]">
              <Dna className="w-7 h-7 text-indigo-300 animate-spin-slow" />
              <span className="text-[11px] font-mono font-bold text-white mt-1">AURA CORE</span>
            </div>

            {/* Connecting Rays & Radial Nodes */}
            {domains.map((domain) => {
              const isSelected = activeDomain === domain.id;
              const rad = (domain.angle * Math.PI) / 180;
              const x = Math.sin(rad) * 190;
              const y = -Math.cos(rad) * 190;

              return (
                <div key={domain.id} className="absolute z-30" style={{ transform: `translate(${x}px, ${y}px)` }}>
                  
                  {/* Ray Line */}
                  <div
                    className={`absolute top-1/2 left-1/2 h-0.5 origin-left -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all ${
                      isSelected ? 'bg-indigo-300 shadow-[0_0_20px_rgba(128,157,255,0.9)]' : 'bg-slate-800'
                    }`}
                    style={{
                      width: '190px',
                      transform: `rotate(${domain.angle + 90}deg)`,
                    }}
                  />

                  {/* Node Pill Button */}
                  <button
                    onClick={() => setActiveDomain(domain.id)}
                    className={`group relative px-4 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all duration-300 flex items-center gap-2 whitespace-nowrap shadow-lg ${
                      isSelected
                        ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white shadow-[0_0_30px_rgba(128,157,255,0.7)] border border-white scale-110'
                        : 'bg-slate-900/95 text-slate-200 border border-slate-700/80 hover:border-indigo-400 hover:text-white'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white animate-ping' : 'bg-indigo-400'}`} />
                    <span>{domain.name}</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Selected Domain HUD Details */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-panel p-8 rounded-3xl border border-indigo-400/30 bg-slate-950 space-y-6 shadow-[0_0_50px_rgba(128,157,255,0.2)] overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 font-semibold">
                    {current.category}
                  </span>
                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> VERIFIED
                  </span>
                </div>

                {/* Domain Image Preview */}
                <div className="relative h-36 rounded-2xl overflow-hidden border border-white/15 bg-slate-900">
                  <img
                    src={current.image}
                    alt={current.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  <h3 className="absolute bottom-3 left-4 text-xl font-display font-bold text-white">
                    {current.name} Domain
                  </h3>
                </div>

                <p className="text-slate-200 text-sm font-light leading-relaxed">
                  {current.description}
                </p>

                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1 font-mono text-xs">
                  <span className="text-slate-400 block">Domain Telemetry Benchmark</span>
                  <span className="text-indigo-300 font-bold block text-sm">{current.stats}</span>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">Node ID: DOM-0{current.id}</span>
                  <a
                    href="#pipeline"
                    className="px-4 py-2 rounded-xl text-xs font-mono font-semibold text-white bg-indigo-500/30 hover:bg-indigo-500/40 border border-indigo-400/50 flex items-center gap-1.5 transition-colors"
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
