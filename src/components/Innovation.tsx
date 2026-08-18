import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dna, Cpu, Layers, Sparkles, CheckCircle2, Zap, ArrowRight, Binary, Image as ImageIcon } from 'lucide-react';

export const Innovation: React.FC = () => {
  // Epigenomic Mapping set as the FIRST active tab by default
  const [activeTab, setActiveTab] = useState<'epigenetics' | 'crispr' | 'protein'>('epigenetics');
  const [comparisonMode, setComparisonMode] = useState<'aura' | 'traditional'>('aura');

  const tabData = {
    epigenetics: {
      title: 'Epigenomic Cell Reprogramming & Mapping',
      subtitle: 'Restoring youthful gene expression cascades through targeted histone editing.',
      description:
        'Demethylating critical locus promoters without altering underlying DNA sequences. Restores mitochondrial respiration and cellular homeostasis in aging tissue matrices.',
      metrics: [
        { label: 'DNA Methylation Reset', value: '88.5%' },
        { label: 'Mitochondrial Surge', value: '+340%' },
        { label: 'Cell Line Longevity', value: '4.8x' },
      ],
      codeSnippet: `MethylationTarget = "Oct4_Promoter_Island_3"\ndCas9_Tet1_Recruit(Locus="Chr11-p15.5")\nEpigeneticAgeDelta = -18.2 Years`,
      icon: Layers,
      imageUrl: '/images/epigenetics.jpg',
      imageCaption: 'Stem Cell Epigenetic Reprogramming & Chromatin Dynamics',
    },
    crispr: {
      title: 'Precision CRISPR-Cas13 AI Targeting',
      subtitle: 'Eliminating off-target genomic modifications with predictive structural modeling.',
      description:
        'Our proprietary transformer model analyzes multi-modal genomic sequences to design gRNA constructs with zero off-target binding across 3 billion base pairs in human somatic tissue.',
      metrics: [
        { label: 'Off-target binding', value: '0.002%' },
        { label: 'Cleavage efficiency', value: '99.8%' },
        { label: 'gRNA Design Speed', value: '1.4 Sec' },
      ],
      codeSnippet: `gRNA_Target = "5'-AUG-CCG-UAA-GCU-GCA-3'"\nPredictorScore(Cas13_Variant_X) = 0.9994\nOffTargetMatches = 0 [Whole Genome Benchmark]`,
      icon: Dna,
      imageUrl: '/images/crispr_targeting.jpg',
      imageCaption: '3D Molecular CRISPR-Cas13 Ligand Binding Visualization',
    },
    protein: {
      title: 'De Novo Protein Structure Synthesis',
      subtitle: 'Folding functional enzymes from scratch without natural template restrictions.',
      description:
        'By combining diffusion generative models with quantum chemical energy calculations, Aura designs custom therapeutic antibodies and synthetic biocatalysts with sub-angstrom atomic accuracy.',
      metrics: [
        { label: 'Atomic Resolution', value: '0.45 Å' },
        { label: 'Solubility Rate', value: '96.4%' },
        { label: 'Affinity Kd', value: '1.2 pM' },
      ],
      codeSnippet: `Structure_Fold = GenerateEnzyme(Target="KRAS-G12D")\nRefinementSteps = 10,000 [Quantum Electrostatics]\nFreeEnergy = -42.8 kcal/mol`,
      icon: Cpu,
      imageUrl: '/images/de_novo_protein.jpg',
      imageCaption: 'High-Resolution 3D De Novo Protein Folding Simulation',
    },
  };

  const currentTab = tabData[activeTab];

  return (
    <section id="innovation" className="relative py-28 deeppiction-section-gradient-light overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with DeepPiction Pill */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 pill-deeppiction shadow-lg mx-auto">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>SCIENCE & INNOVATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white leading-tight">
            Pioneering Synthetic <br />
            <span className="text-gradient-sky">Molecular Biology</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light">
            Moving biotechnology from slow trial-and-error chemistry to deterministic, digital code execution.
          </p>
        </div>

        {/* Tab Navigation Controls — Epigenomic Mapping FIRST */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(['epigenetics', 'crispr', 'protein'] as const).map((key) => {
            const item = tabData[key];
            const Icon = item.icon;
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-3.5 rounded-2xl font-display font-semibold text-xs sm:text-sm flex items-center gap-2.5 transition-all duration-300 ${
                  isActive
                    ? 'glass-panel border-cyan-400/80 text-white shadow-[0_0_30px_rgba(0,242,254,0.3)] scale-105'
                    : 'bg-slate-950/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-300' : 'text-slate-400'}`} />
                <span>{item.title.split(' ')[0]} {item.title.split(' ')[1]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Main Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left Description & Image Card */}
            <div className="lg:col-span-6 glass-panel p-8 sm:p-10 rounded-3xl border border-white/20 flex flex-col justify-between space-y-6 shadow-2xl">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  <Zap className="w-3.5 h-3.5" />
                  <span>ACTIVE INNOVATION MATRIX</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white leading-tight">
                  {currentTab.title}
                </h3>

                <p className="text-sm font-mono text-cyan-200">
                  {currentTab.subtitle}
                </p>

                <p className="text-slate-200 text-sm font-light leading-relaxed">
                  {currentTab.description}
                </p>

                {/* Embedded Scientific Image View */}
                <div className="relative h-44 rounded-2xl overflow-hidden border border-white/15 shadow-xl my-4 bg-slate-900">
                  <img
                    src={currentTab.imageUrl}
                    alt={currentTab.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  <span className="absolute bottom-3 left-4 text-xs font-mono text-cyan-200 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                    {currentTab.imageCaption}
                  </span>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                {currentTab.metrics.map((m, idx) => (
                  <div key={idx} className="space-y-1">
                    <span className="block text-xl font-display font-bold text-cyan-300">{m.value}</span>
                    <span className="text-[11px] font-mono text-slate-300">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Code & Benchmark Preview */}
            <div className="lg:col-span-6 glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-400/30 bg-slate-950/90 flex flex-col justify-between space-y-6 shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800 font-mono text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Binary className="w-4 h-4 text-cyan-300" />
                    <span>AURA_ENGINE_EXECUTABLE.py</span>
                  </div>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> EXECUTING
                  </span>
                </div>

                <pre className="font-mono text-xs sm:text-sm text-cyan-200 bg-slate-900/90 p-5 rounded-2xl border border-slate-800 leading-relaxed overflow-x-auto">
                  {currentTab.codeSnippet}
                </pre>
              </div>

              {/* Benchmark Toggle Box */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-200">
                  <span>BENCHMARK COMPARISON</span>
                  <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
                    <button
                      onClick={() => setComparisonMode('aura')}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                        comparisonMode === 'aura'
                          ? 'bg-cyan-400 text-slate-950 shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      AURA PLATFORM
                    </button>
                    <button
                      onClick={() => setComparisonMode('traditional')}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                        comparisonMode === 'traditional'
                          ? 'bg-slate-800 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      TRADITIONAL WET-LAB
                    </button>
                  </div>
                </div>

                {comparisonMode === 'aura' ? (
                  <div className="p-4 bg-cyan-950/40 border border-cyan-500/30 rounded-xl flex items-center justify-between text-xs font-mono text-cyan-200">
                    <div>
                      <p className="font-bold text-white">Discovery Cycle: 14 Days</p>
                      <p className="text-[11px] text-slate-300">In-Silico Simulation & High-Throughput Synthesis</p>
                    </div>
                    <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full font-bold">
                      99.8% Eff.
                    </span>
                  </div>
                ) : (
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between text-xs font-mono text-slate-400">
                    <div>
                      <p className="font-bold text-slate-200">Discovery Cycle: 4.5 Years</p>
                      <p className="text-[11px] text-slate-400">Manual Assays & Physical Library Screening</p>
                    </div>
                    <span className="px-3 py-1 bg-slate-800 text-slate-400 rounded-full font-bold">
                      12.4% Eff.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
