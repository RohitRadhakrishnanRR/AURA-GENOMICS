import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dna, Cpu, Layers, Sparkles, Zap, Binary } from 'lucide-react';
import { DomainModel3D } from './DomainModel3D';

export const Innovation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'crispr' | 'protein' | 'epigenetics'>('crispr');
  const [comparisonMode, setComparisonMode] = useState<'aura' | 'traditional'>('aura');

  const tabData = {
    crispr: {
      domainId: 3,
      title: 'Precision CRISPR-Cas13 Epigenetic Editing',
      subtitle: 'Sub-Angstrom Off-Target Binding Elimination',
      description:
        'Our generative deep learning platform optimizes guide RNA secondary structure, delivering 99.94% binding specificity with zero off-target DNA cleavage across multi-locus gene targets.',
      imageCaption: '3D WebGL Structural Cas13 Ribonucleoprotein Model',
      metrics: [
        { label: 'Off-Target Safety', value: '99.94%' },
        { label: 'Synthesis Cycle', value: '< 14 Days' },
        { label: 'Model Confidence', value: '0.45 Å RMSD' },
      ],
      codeSnippet: `// Aura Genomic AI Guide Optimizer v4.2
const gRNA = await AuraEngine.optimizeGuide({
  targetLocus: "TP53-EXON-7",
  maxOffTargetKd: 0.01, // Picomolar threshold
  structuralFolding: "SUB_ANGSTROM_3D"
});`,
      comparison: {
        aura: { time: '14 Days', accuracy: '99.94%', cost: '$4.2k / Lead' },
        traditional: { time: '18 Months', accuracy: '82.40%', cost: '$180k / Lead' },
      },
    },
    protein: {
      domainId: 1,
      title: 'Generative De-Novo Protein Structure Synthesis',
      subtitle: 'Petascale Folding & Allosteric Pocket Discovery',
      description:
        'Simulating 1.2M atomic conformations per second using 3D graph neural networks. Rapidly folding novel therapeutic enzymes and synthetic antibody scaffolds.',
      imageCaption: '3D WebGL Generative Protein Scaffold Wireframe',
      metrics: [
        { label: 'Docking Conformations', value: '1.2M / sec' },
        { label: 'Allosteric Accuracy', value: '99.88%' },
        { label: 'Lead Lead Time', value: '< 48 Hours' },
      ],
      codeSnippet: `// 3D Protein Scaffold Synthesis
const scaffold = await ProteinDiffusion.generate({
  targetPocket: "KRAS-G12C-ALLOSTERIC",
  backboneType: "ALPHA_BETA_BARREL",
  solubilityScore: 0.98
});`,
      comparison: {
        aura: { time: '48 Hours', accuracy: '99.88%', cost: '$1.8k / Lead' },
        traditional: { time: '12 Months', accuracy: '74.10%', cost: '$250k / Lead' },
      },
    },
    epigenetics: {
      domainId: 5,
      title: 'Single-Cell Epigenomic Chromatin Mapping',
      subtitle: '3D Histone Methylation & Transcriptome Dynamics',
      description:
        'Profiling chromatin accessibility and 3D genome architecture at single-cell resolution across 4.2M patient tissue samples.',
      imageCaption: '3D WebGL Chromatin Loop & Histone Mesh',
      metrics: [
        { label: 'Single-Cell Resolution', value: '100k Cells/Run' },
        { label: 'Locus Coverage', value: '99.99%' },
        { label: 'Processing Speed', value: '4.2 Sec/Biopsy' },
      ],
      codeSnippet: `// Single-Cell Chromatin Analysis
const epigenomeMap = await SingleCellOmics.profile({
  sampleId: "CLINICAL-BIOPSY-8891",
  histoneMarks: ["H3K4me3", "H3K27ac"],
  spatialResolution: "SUB_CELLULAR"
});`,
      comparison: {
        aura: { time: '4.2 Seconds', accuracy: '99.99%', cost: '$0.4k / Assay' },
        traditional: { time: '3 Weeks', accuracy: '88.50%', cost: '$25k / Assay' },
      },
    },
  };

  const currentTab = tabData[activeTab];

  return (
    <section id="innovation" className="relative py-28 bg-[#050811] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 pill-deeppiction shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>PLATFORM INNOVATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            Accelerating Scientific Discovery <br />
            <span className="text-gradient-sky">At Unprecedented Scale</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light">
            Compare traditional wet-lab timelines with Aura Genomics’ exascale AI model execution.
          </p>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div className="flex justify-center">
          <div className="glass-panel p-1.5 rounded-2xl border border-white/20 flex flex-wrap gap-2 bg-slate-950/80 shadow-xl">
            <button
              onClick={() => setActiveTab('crispr')}
              className={`px-5 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'crispr'
                  ? 'bg-gradient-to-r from-cyan-400 to-teal-300 text-slate-950 shadow-[0_0_20px_rgba(0,242,254,0.4)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Dna className="w-4 h-4" />
              <span>CRISPR-Cas13 Editing</span>
            </button>

            <button
              onClick={() => setActiveTab('protein')}
              className={`px-5 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'protein'
                  ? 'bg-gradient-to-r from-cyan-400 to-teal-300 text-slate-950 shadow-[0_0_20px_rgba(0,242,254,0.4)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>Generative Protein Folding</span>
            </button>

            <button
              onClick={() => setActiveTab('epigenetics')}
              className={`px-5 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'epigenetics'
                  ? 'bg-gradient-to-r from-cyan-400 to-teal-300 text-slate-950 shadow-[0_0_20px_rgba(0,242,254,0.4)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Epigenomic Mapping</span>
            </button>
          </div>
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
            {/* Left Description & 3D WebGL Viewport */}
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

                {/* Real-time 3D WebGL Graphic Model Viewport */}
                <DomainModel3D domainId={currentTab.domainId} className="my-4" />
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
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-400 flex items-center gap-2">
                    <Binary className="w-4 h-4 text-cyan-400" />
                    EXASCALE AI SDK CALL
                  </span>
                  <span className="text-[11px] font-mono text-emerald-400 px-2.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                    STATUS: OPTIMAL
                  </span>
                </div>

                {/* Code Window */}
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300 overflow-x-auto shadow-inner">
                  <pre><code>{currentTab.codeSnippet}</code></pre>
                </div>
              </div>

              {/* Benchmark Comparison Matrix */}
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-300 uppercase tracking-wider">
                    Performance Benchmark Comparison
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setComparisonMode('aura')}
                      className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                        comparisonMode === 'aura' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Aura AI Engine
                    </button>
                    <button
                      onClick={() => setComparisonMode('traditional')}
                      className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                        comparisonMode === 'traditional' ? 'bg-slate-800 text-slate-200' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Traditional Wet-Lab
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 font-mono text-xs">
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                    <span className="text-slate-400 block mb-1">Time to Lead</span>
                    <span className={`text-base font-bold ${comparisonMode === 'aura' ? 'text-emerald-300' : 'text-amber-400'}`}>
                      {currentTab.comparison[comparisonMode].time}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                    <span className="text-slate-400 block mb-1">Accuracy</span>
                    <span className={`text-base font-bold ${comparisonMode === 'aura' ? 'text-cyan-300' : 'text-slate-300'}`}>
                      {currentTab.comparison[comparisonMode].accuracy}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                    <span className="text-slate-400 block mb-1">Est. Cost</span>
                    <span className={`text-base font-bold ${comparisonMode === 'aura' ? 'text-indigo-300' : 'text-rose-400'}`}>
                      {currentTab.comparison[comparisonMode].cost}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
