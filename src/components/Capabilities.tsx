import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dna, ShieldAlert, Cpu, Layers, Sparkles, X, ChevronRight, Zap, Check, Image as ImageIcon } from 'lucide-react';

export interface CapabilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  badge: string;
  icon: any;
  imageUrl: string;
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
      id: 'rna-therapeutics',
      title: 'RNA Therapeutics & Nanoparticles',
      category: 'Therapeutic Synthesis',
      description:
        'End-to-end design of tissue-specific mRNA and siRNA drugs with bio-optimized lipid nanoparticle (LNP) targeting vectors.',
      badge: 'mRNA & LNP Engineering',
      icon: Dna,
      imageUrl: '/images/clearing_imaging.jpg',
      specs: {
        throughput: '2.4 Million mRNA Constructs / Month',
        accuracy: '99.91% Target Selectivity',
        leadTime: '12 Days In-Silico to Synthesized LNP',
        applications: ['Rare Genetic Diseases', 'Oncology Vaccines', 'Cardiovascular Gene Repair'],
      },
      colorTheme: 'from-cyan-500/30 to-teal-500/20 border-cyan-400/40 text-cyan-300',
    },
    {
      id: 'high-throughput',
      title: 'High-Throughput In-Silico Screening',
      category: 'Exascale Simulation',
      description:
        'Massively parallel virtual screening of small molecule compound libraries against complex multi-state protein conformations.',
      badge: '100k Compounds / Min',
      icon: Cpu,
      imageUrl: '/images/quantum_docking.jpg',
      specs: {
        throughput: '1.2 Billion Virtual Ligands / Day',
        accuracy: '0.45 Å RMSD Docking Precision',
        leadTime: '< 24 Hours Complete Virtual Screen',
        applications: ['Allosteric Kinase Inhibitors', 'Protease Blockers', 'CNS Penetrant Drugs'],
      },
      colorTheme: 'from-emerald-500/30 to-teal-500/20 border-emerald-400/40 text-emerald-300',
    },
    {
      id: 'synthetic-genome',
      title: 'Synthetic Genome Assembly',
      category: 'Synthetic Bio-Engineering',
      description:
        'De-novo synthesis of bacterial and viral genomes optimized for industrial protein expression and targeted viral gene therapy.',
      badge: 'Megabase Synthesis',
      icon: Layers,
      imageUrl: '/images/target_discovery.jpg',
      specs: {
        throughput: '5.2 Mb Synthesized Sequence / Week',
        accuracy: 'Zero Insertion-Deletion Error Rate',
        leadTime: '14 Days Assembly Cycle',
        applications: ['AAV Capsid Engineering', 'Industrial Bio-Foundries', 'Metabolic Pathway Wiring'],
      },
      colorTheme: 'from-purple-500/30 to-indigo-500/20 border-purple-400/40 text-purple-300',
    },
    {
      id: 'epigenetic-reprogramming',
      title: 'Epigenetic Cell Reprogramming',
      category: 'Cellular Regeneration',
      description:
        'Reversing cellular senescence markers and restoring youthful epigenetic methylation landscapes without loss of cell identity.',
      badge: 'Senescence Reversal',
      icon: Sparkles,
      imageUrl: '/images/epigenetics.jpg',
      specs: {
        throughput: '10,000 Cell Lines Screened',
        accuracy: '88.5% Methylation Reversal',
        leadTime: '7 Days Reprogramming Protocol',
        applications: ['Cardiac Tissue Repair', 'Neurodegeneration Recovery', 'Ophthalmology Regeneration'],
      },
      colorTheme: 'from-amber-500/30 to-orange-500/20 border-amber-400/40 text-amber-300',
    },
  ];

  return (
    <section id="capabilities" className="relative py-28 deeppiction-section-gradient-light overflow-hidden">
      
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
                {/* Visual Image Background Overlay */}
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                  style={{ backgroundImage: `url(${cap.imageUrl})` }}
                />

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
                    className="text-xs font-mono font-semibold text-cyan-300 hover:text-cyan-200 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>View Specifications</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Specifications Modal Drawer */}
      <AnimatePresence>
        {selectedCap && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel w-full max-w-2xl p-8 rounded-3xl border border-cyan-400/40 bg-slate-950 relative space-y-6 shadow-[0_0_60px_rgba(0,242,254,0.3)] overflow-hidden"
            >
              <button
                onClick={() => setSelectedCap(null)}
                className="absolute top-6 right-6 p-2 rounded-full glass-pill text-slate-300 hover:text-white"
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
