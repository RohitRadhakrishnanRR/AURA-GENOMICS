import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, ShieldCheck, Zap, Image as ImageIcon, ArrowRight, Download } from 'lucide-react';

export const AccordionShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<number>(1);

  const showcaseItems = [
    {
      id: 1,
      num: '01',
      title: 'Clearing & Imaging',
      fullTitle: 'Clearing & Imaging Transparency at Cellular Resolution',
      tagline: 'DISCO Light-Sheet Microscopy & Tissue Optical Clearing',
      badge: 'DISCO LIGHT-SHEET MICROSCOPY',
      description:
        'High-speed 3D light-sheet microscopy capturing whole-organism cellular architecture. Following administration of a labeled compound, we render tissue completely transparent while preserving structural integrity.',
      metrics: [
        { label: 'Clearing Depth', value: '100% Organism' },
        { label: '3D Voxel Size', value: '0.65 µm' },
        { label: 'Scan Time', value: '18 Mins' },
      ],
      imageUrl: '/images/clearing_imaging.jpg',
      borderColor: 'border-cyan-400/40',
      gradient: 'from-cyan-950/40 via-slate-950 to-slate-950',
      accentColor: 'text-cyan-300',
    },
    {
      id: 2,
      num: '02',
      title: 'Whole-Body Distribution',
      fullTitle: 'Whole-Body Pharmacokinetics & Bio-Distribution',
      tagline: 'Whole-Body Cellular Mapping in Intact Specimens',
      badge: 'PETASCALE WHOLE-BODY MAPPING',
      description:
        'Tracing therapeutic vector bio-distribution, off-target accumulation, and clearance routes across intact organs at single-cell resolution.',
      metrics: [
        { label: 'Target Accuracy', value: '99.92%' },
        { label: 'Resolution', value: 'Single-Cell' },
        { label: 'Data Depth', value: '4.2 TB / Specimen' },
      ],
      imageUrl: '/images/drug_distribution.jpg',
      borderColor: 'border-indigo-400/40',
      gradient: 'from-indigo-950/40 via-slate-950 to-slate-950',
      accentColor: 'text-indigo-300',
    },
    {
      id: 3,
      num: '03',
      title: 'Multi-Omics Single-Cell',
      fullTitle: 'Multi-Omics Single-Cell Transcriptomics Engine',
      tagline: 'Simultaneous Profiling of 100,000+ Cells Per Assay',
      badge: 'SINGLE-CELL TRANSCRIPTOMICS',
      description:
        'Integrating single-cell RNA sequencing with spatial epigenetic methylation markers to uncover rare cell subpopulations driving disease progression and drug resistance.',
      metrics: [
        { label: 'Cells / Assay', value: '100,000+' },
        { label: 'Gene Loci', value: '24,000 Genes' },
        { label: 'Cell Sensitivity', value: '99.98%' },
      ],
      imageUrl: '/images/multi_omics.jpg',
      borderColor: 'border-emerald-400/40',
      gradient: 'from-emerald-950/40 via-slate-950 to-slate-950',
      accentColor: 'text-emerald-300',
    },
    {
      id: 4,
      num: '04',
      title: 'Spatial Architecture',
      fullTitle: 'Sub-Cellular Spatial Tissue Micro-Environment',
      tagline: 'Preserving 3D Spatial Context in Intact Micro-Tissues',
      badge: 'SPATIAL CHROMATIN MAPPING',
      description:
        'Mapping 3D cellular interactions and local signaling micro-environments within tumor stroma and immune infiltration zones without tissue dissociation.',
      metrics: [
        { label: 'Spatial Precision', value: '100 nm' },
        { label: 'Cell Inter-Action', value: '48 Receptor Pairs' },
        { label: 'Sample Throughput', value: '96 Slides / Day' },
      ],
      imageUrl: '/images/spatial_architecture.jpg',
      borderColor: 'border-purple-400/40',
      gradient: 'from-purple-950/40 via-slate-950 to-slate-950',
      accentColor: 'text-purple-300',
    },
    {
      id: 5,
      num: '05',
      title: 'Precision LNP Delivery',
      fullTitle: 'Targeted Lipid Nanoparticle Payload Delivery',
      tagline: 'In-Silico Membrane Fusion & LNP Organotrope Optimization',
      badge: 'QUANTUM LNP DOCKING',
      description:
        'Predicting cell-surface receptor endocytosis and cytosolic mRNA release kinetics using molecular dynamics and machine learning.',
      metrics: [
        { label: 'Encapsulation Eff.', value: '98.6%' },
        { label: 'Endosomal Escape', value: '4.5x Higher' },
        { label: 'Toxicity Profile', value: 'Zero Cytotoxicity' },
      ],
      imageUrl: '/images/de_novo_protein.jpg',
      borderColor: 'border-teal-400/40',
      gradient: 'from-teal-950/40 via-slate-950 to-slate-950',
      accentColor: 'text-teal-300',
    },
  ];

  const handleNext = () => {
    setActiveId((prev) => (prev === showcaseItems.length ? 1 : prev + 1));
  };

  const handlePrev = () => {
    setActiveId((prev) => (prev === 1 ? showcaseItems.length : prev - 1));
  };

  const activeItem = showcaseItems.find((item) => item.id === activeId) || showcaseItems[0];

  return (
    <section className="relative py-28 deeppiction-section-gradient-violet overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with DeepPiction Pill */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 pill-deeppiction shadow-lg mx-auto">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>3D HOLOGRAPHIC SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            A Holistic, Multiscale <br />
            <span className="text-gradient-sky">Biotechnological Deck</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light">
            Explore our computational biology technology modules using the 3D interactive card deck below.
          </p>
        </div>

        {/* Step Indicator Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {showcaseItems.map((item) => {
            const isSelected = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all duration-300 flex items-center gap-2 ${
                  isSelected
                    ? 'bg-slate-900 text-cyan-300 border border-cyan-400/60 shadow-[0_0_20px_rgba(0,242,254,0.3)] scale-105'
                    : 'bg-slate-950/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                <span>{item.num}</span>
                <span className="hidden md:inline">{item.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Holographic Deck Wrapper */}
        <div className="relative flex flex-col items-center justify-center">
          
          {/* Desktop Floating Prev Arrow Button (Hidden on Mobile to Prevent Text Overlap) */}
          <button
            onClick={handlePrev}
            className="hidden md:flex absolute -left-4 lg:left-2 z-30 p-3.5 rounded-full glass-panel border border-white/25 text-white hover:border-cyan-400 hover:text-cyan-300 transition-all duration-300 shadow-2xl group"
            title="Previous Technology Module"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Active 3D Holographic Card View */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.94, rotateY: -8 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.94, rotateY: 8 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className={`w-full max-w-5xl glass-panel p-6 sm:p-10 rounded-3xl border ${activeItem.borderColor} bg-gradient-to-br ${activeItem.gradient} shadow-[0_0_60px_rgba(0,0,0,0.6)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-20`}
            >
              {/* Left Image Visual Card */}
              <div className="lg:col-span-6 relative">
                <div className="relative h-60 sm:h-80 rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-slate-950">
                  <img
                    src={activeItem.imageUrl}
                    alt={activeItem.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  {/* Badge Overlay */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] sm:text-[11px] font-mono bg-slate-950/90 text-cyan-300 border border-cyan-400/40 backdrop-blur-md font-bold">
                    <Zap className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{activeItem.badge}</span>
                  </div>

                  <div className="absolute bottom-4 left-4 text-xs font-mono text-cyan-300 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                    High-Resolution Optical Imaging Render
                  </div>
                </div>
              </div>

              {/* Right Telemetry Details */}
              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                    <span className={`px-3 py-0.5 rounded-full bg-slate-900 border ${activeItem.borderColor} ${activeItem.accentColor} font-bold`}>
                      MODULE {activeItem.num}
                    </span>
                    <span className="text-emerald-400 flex items-center gap-1 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" /> IN-SILICO VERIFIED
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-3xl font-display font-extrabold text-white leading-tight">
                    {activeItem.fullTitle}
                  </h3>

                  <p className="text-xs sm:text-sm font-mono text-cyan-200">
                    {activeItem.tagline}
                  </p>

                  <p className="text-slate-200 text-xs sm:text-sm font-light leading-relaxed">
                    {activeItem.description}
                  </p>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3 p-3.5 rounded-2xl bg-slate-950/90 border border-white/10 text-xs font-mono">
                  {activeItem.metrics.map((m, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <span className="block text-sm sm:text-lg font-display font-bold text-white leading-tight">{m.value}</span>
                      <span className="text-[9px] sm:text-[10px] font-mono text-slate-300 block">{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href="#pipeline"
                    className="px-5 py-3 rounded-xl font-display font-semibold text-xs text-slate-950 bg-gradient-to-r from-cyan-300 via-teal-200 to-emerald-300 hover:shadow-[0_0_25px_rgba(0,242,254,0.4)] transition-all duration-300 flex items-center gap-2"
                  >
                    <span>Launch In-Silico Pipeline</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#research"
                    className="px-4 py-3 rounded-xl font-mono text-xs font-semibold text-slate-200 glass-panel glass-panel-hover border border-slate-700 flex items-center gap-2"
                  >
                    <Download className="w-4 h-4 text-cyan-300" />
                    <span>Technical Whitepaper</span>
                  </a>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Desktop Floating Next Arrow Button */}
          <button
            onClick={handleNext}
            className="hidden md:flex absolute -right-4 lg:right-2 z-30 p-3.5 rounded-full glass-panel border border-white/25 text-white hover:border-cyan-400 hover:text-cyan-300 transition-all duration-300 shadow-2xl group"
            title="Next Technology Module"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Dedicated Mobile Prev / Next Controls (Sits Cleanly Below Card - ZERO Overlap with Text) */}
          <div className="flex md:hidden items-center justify-between gap-3 mt-5 w-full max-w-5xl z-30">
            <button
              onClick={handlePrev}
              className="flex-1 py-3 px-4 rounded-xl glass-panel border border-cyan-400/40 bg-slate-950/90 text-xs font-mono text-cyan-300 font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
            >
              <ChevronLeft className="w-4 h-4 text-cyan-300" />
              <span>Prev Module</span>
            </button>
            <button
              onClick={handleNext}
              className="flex-1 py-3 px-4 rounded-xl glass-panel border border-cyan-400/40 bg-slate-950/90 text-xs font-mono text-cyan-300 font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
            >
              <span>Next Module</span>
              <ChevronRight className="w-4 h-4 text-cyan-300" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
