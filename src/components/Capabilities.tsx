import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dna, Cpu, Layers, Sparkles, X, ChevronRight, Zap, Check } from 'lucide-react';

export interface CapabilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  badge: string;
  icon: any;
  specs: {
    throughput: string;
    accuracy: string;
    leadTime: string;
    applications: string[];
  };
  colorTheme: string;
}

export const Capabilities: React.FC = () => {
  const [selectedCap, setSelectedCap] = useState<CapabilityItem | null>(null);

  const capabilities: CapabilityItem[] = [
    {
      id: 'cap-1',
      title: 'Whole-Genome AI Assembly & Annotation',
      category: 'Petascale Genomics',
      description:
        'De-novo assembly of complex polyploid and human genomes within hours utilizing deep transformer neural networks.',
      badge: 'Exascale AI',
      icon: Dna,
      specs: {
        throughput: '150,000 Genomes / Month',
        accuracy: '99.999% Quality Score (Q50)',
        leadTime: '< 6 Hours',
        applications: ['De-Novo Assembly', 'Structural Variant Calling', 'Long-Read Polishing'],
      },
      colorTheme: 'border-cyan-400/40 text-cyan-300',
    },
    {
      id: 'cap-2',
      title: 'Structural CRISPR Off-Target Scanning',
      category: 'In-Silico Safety Benchmark',
      description: 'Evaluating genome-wide guide RNA target binding energetics and DNA cleavage specificity at sub-angstrom scale.',
      badge: 'Sub-Angstrom QC',
      icon: Cpu,
      specs: {
        throughput: '500,000 gRNA Guides / Day',
        accuracy: '99.94% Specificity Score',
        leadTime: '< 2 Hours',
        applications: ['Gene Editing Safety', 'Prime Editing Design', 'Epigenetic Effector Profiling'],
      },
      colorTheme: 'border-emerald-400/40 text-emerald-300',
    },
    {
      id: 'cap-3',
      title: 'High-Throughput De-Novo Protein Design',
      category: 'Structural Biology',
      description: 'Generative diffusion models producing novel therapeutic antibody scaffolds and enzyme catalysts with targeted stability.',
      badge: 'Generative Diffusion',
      icon: Layers,
      specs: {
        throughput: '20,000 Protein Scaffolds / Cycle',
        accuracy: '0.45 Å RMSD to Target',
        leadTime: '14 Days Lead Assembly',
        applications: ['Neo-Antigen Antibodies', 'Bi-Specific Engagers', 'Therapeutic Enzymes'],
      },
      colorTheme: 'border-violet-400/40 text-violet-300',
    },
    {
      id: 'cap-4',
      title: 'Single-Cell Spatial Transcriptomics',
      category: 'Multi-Omics Profiling',
      description: 'Mapping 3D cellular gene expression profiles directly within intact tissue biopsies at single-cell resolution.',
      badge: 'Spatial Omics',
      icon: Sparkles,
      specs: {
        throughput: '1M Cells / Biopsy',
        accuracy: 'Single-Cell Resolution',
        leadTime: '48 Hours',
        applications: ['Tumor Microenvironment', 'Neuro-Degeneration', 'Immunological Cell Maps'],
      },
      colorTheme: 'border-amber-400/40 text-amber-300',
    },
  ];

  return (
    <section id="capabilities" className="relative py-28 bg-[#050811] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 pill-deeppiction shadow-md">
            <Zap className="w-3.5 h-3.5 text-cyan-300" />
            <span>ENTERPRISE CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            Next-Gen Molecular <br />
            <span className="text-gradient-sky">Capabilities & Services</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light">
            Engineered to empower global biopharma leaders with rapid, reproducible in-silico discovery tools.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.id}
                className="group relative glass-panel p-8 rounded-3xl border border-white/20 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-2xl space-y-6"
              >
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-300 uppercase tracking-wider">
                      {cap.category}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-cyan-500/20 text-cyan-200 border border-cyan-400/30">
                      {cap.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className={`p-3.5 rounded-2xl bg-slate-950 border ${cap.colorTheme} shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {cap.title}
                    </h3>
                  </div>

                  <p className="text-slate-200 text-sm font-light leading-relaxed">
                    {cap.description}
                  </p>
                </div>

                <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="text-xs font-mono text-slate-300">
                    Lead time: <span className="text-cyan-300 font-bold">{cap.specs.leadTime}</span>
                  </div>
                  <button
                    onClick={() => setSelectedCap(cap)}
                    className="px-4 py-2 rounded-xl text-xs font-mono font-semibold text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 flex items-center gap-1 transition-all"
                  >
                    <span>Inspect Specs</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedCap && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel w-full max-w-xl p-8 rounded-3xl border border-cyan-400/40 bg-slate-950 space-y-6 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedCap(null)}
                className="absolute top-6 right-6 p-2 rounded-full glass-pill text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="p-3.5 rounded-2xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                  <selectedCap.icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-cyan-300">{selectedCap.category}</span>
                  <h3 className="text-2xl font-display font-bold text-white">{selectedCap.title}</h3>
                </div>
              </div>

              <p className="text-slate-200 text-sm leading-relaxed">{selectedCap.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs font-mono">
                <div>
                  <span className="text-slate-400 block">Monthly Throughput</span>
                  <span className="text-sm font-bold text-cyan-300">{selectedCap.specs.throughput}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Precision Accuracy</span>
                  <span className="text-sm font-bold text-emerald-300">{selectedCap.specs.accuracy}</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-slate-300 block uppercase">Therapeutic Applications</span>
                <div className="flex flex-wrap gap-2">
                  {selectedCap.specs.applications.map((app, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5 text-cyan-400" />
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => setSelectedCap(null)}
                  className="px-6 py-2.5 rounded-xl font-display font-semibold text-xs text-slate-950 bg-gradient-to-r from-cyan-300 to-emerald-300"
                >
                  Close Specifications
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
