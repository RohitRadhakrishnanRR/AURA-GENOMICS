import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Activity, Atom, TestTube, CheckCircle, ChevronRight, Sliders, Server, ShieldAlert, Image as ImageIcon } from 'lucide-react';

export const Pipeline: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<number>(1);

  const stages = [
    {
      id: 1,
      step: '01',
      title: 'Genomic Target Discovery',
      short: 'Target Identification',
      icon: Search,
      badge: 'AI Sequence Engine',
      telemetry: {
        targetGene: 'KRAS-G12C / TP53 Mutated Locus',
        bindingAffinity: '1.4 pM (Picomolar)',
        processingSpeed: '45,000 Genomes / Hour',
        confidenceScore: '99.98%',
        status: 'COMPLETE',
        formula: 'C28H32Cl2N6O3',
      },
      details:
        'Scanning multi-omics database of 4.2M clinical samples to pinpoint oncogenic drivers and identify vulnerable allosteric binding pockets.',
      imageUrl: '/images/target_discovery.jpg',
    },
    {
      id: 2,
      step: '02',
      title: 'Molecular Docking & Folding',
      short: '3D Binding Dynamics',
      icon: Atom,
      badge: 'Quantum Simulation',
      telemetry: {
        targetGene: 'EGFR-vIII Exon Variant',
        bindingAffinity: '0.8 pM (High Selectivity)',
        processingSpeed: '1.2M Conformations / Sec',
        confidenceScore: '99.94%',
        status: 'COMPLETE',
        formula: 'C34H40N8O4S',
      },
      details:
        'Simulating quantum-mechanical electrostatic forces to optimize molecular ligand docking with zero sterical hindrance.',
      imageUrl: '/images/molecular_docking.jpg',
    },
    {
      id: 3,
      step: '03',
      title: 'Automated Synthesis Protocol',
      short: 'In-Silico Assembly',
      icon: TestTube,
      badge: 'Robotic Bio-Foundry',
      telemetry: {
        targetGene: 'RNA-Pol II Inhibitor Construct',
        bindingAffinity: '2.1 pM',
        processingSpeed: '96 Wells / 18 Mins',
        confidenceScore: '99.85%',
        status: 'IN-PROGRESS',
        formula: 'C42H56N10O8',
      },
      details:
        'Translating validated molecular designs directly to automated robotic oligonucleotide synthesizers with real-time mass spectrometry QC.',
      imageUrl: '/images/drug_distribution.jpg',
    },
    {
      id: 4,
      step: '04',
      title: 'Clinical Organoid Simulation',
      short: 'Pharmacokinetics & Toxicity',
      icon: Activity,
      badge: 'Digital Twin Model',
      telemetry: {
        targetGene: 'Hepatocyte Micro-tissue Organoid',
        bindingAffinity: 'IC50 = 0.4 nM',
        processingSpeed: 'Full PK/PD Simulation in 4 Sec',
        confidenceScore: '99.91%',
        status: 'SIMULATING',
        formula: 'C31H38FN5O4',
      },
      details:
        'Predicting hepatic clearance, tissue distribution, and cardiotoxicity in digital twin organoid models prior to wet-lab trials.',
      imageUrl: '/images/spatial_architecture.jpg',
    },
  ];

  const current = stages.find((s) => s.id === selectedStage) || stages[0];

  return (
    <section id="pipeline" className="relative py-28 deeppiction-section-gradient-indigo overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 pill-deeppiction shadow-md mb-4">
              <Server className="w-3.5 h-3.5 text-emerald-300" />
              <span>RESEARCH ARCHITECTURE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
              The In-Silico <br />
              <span className="text-gradient-sky">Molecular Pipeline</span>
            </h2>
          </div>
          <p className="text-slate-300 text-sm max-w-md font-light">
            Click any phase to inspect real-time molecular data parameters, docking kinetics, and automated synthesis status.
          </p>
        </div>

        {/* Pipeline Circuit Stepper Nodes */}
        <div className="relative mb-12">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {stages.map((stage) => {
              const Icon = stage.icon;
              const isSelected = selectedStage === stage.id;
              return (
                <button
                  key={stage.id}
                  onClick={() => setSelectedStage(stage.id)}
                  className={`text-left p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between h-52 ${
                    isSelected
                      ? 'glass-panel border-emerald-400/80 shadow-[0_0_30px_rgba(16,185,129,0.3)] scale-[1.03]'
                      : 'bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/80'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full ${
                        isSelected
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      STAGE {stage.step}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isSelected
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50'
                          : 'bg-slate-900/80 text-slate-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-display font-bold text-white mb-1">
                      {stage.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-300 truncate">
                      {stage.badge}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Telemetry Inspector HUD */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="glass-panel p-8 sm:p-10 rounded-3xl border border-emerald-400/30 bg-slate-950/90 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-2xl"
          >
            {/* Left Info */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="text-xs font-mono text-emerald-300 font-bold uppercase tracking-wider">
                  TELEMETRY INSPECTOR — {current.short}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                {current.title}
              </h3>

              <p className="text-slate-200 text-sm font-light leading-relaxed">
                {current.details}
              </p>

              {/* Stage Image Preview */}
              <div className="relative h-40 rounded-2xl overflow-hidden border border-white/15 shadow-xl my-3 bg-slate-900">
                <img
                  src={current.imageUrl}
                  alt={current.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                <span className="absolute bottom-3 left-4 text-xs font-mono text-emerald-300 flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5" />
                  Stage Visual Telemetry Render
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs font-mono text-slate-200">
                <div className="flex justify-between">
                  <span className="text-slate-400">Molecule Formula:</span>
                  <span className="text-cyan-300 font-bold">{current.telemetry.formula}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Target Gene Matrix:</span>
                  <span className="text-emerald-300 font-bold">{current.telemetry.targetGene}</span>
                </div>
              </div>
            </div>

            {/* Right Telemetry Cards */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 text-xs font-mono my-auto">
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1 shadow-md">
                <span className="text-slate-400">Binding Affinity (Kd)</span>
                <p className="text-xl font-bold text-emerald-300">{current.telemetry.bindingAffinity}</p>
                <span className="text-[10px] text-slate-400">Sub-nanomolar precision</span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1 shadow-md">
                <span className="text-slate-400">Processing Rate</span>
                <p className="text-xl font-bold text-cyan-300">{current.telemetry.processingSpeed}</p>
                <span className="text-[10px] text-slate-400">GPU Cluster Acceleration</span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1 shadow-md">
                <span className="text-slate-400">Model Confidence</span>
                <p className="text-xl font-bold text-indigo-300">{current.telemetry.confidenceScore}</p>
                <span className="text-[10px] text-slate-400">Cross-validated 10k trials</span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1 shadow-md">
                <span className="text-slate-400">Pipeline Status</span>
                <p className="text-xl font-bold text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  {current.telemetry.status}
                </p>
                <span className="text-[10px] text-slate-400">Ready for Foundry Dispatch</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
