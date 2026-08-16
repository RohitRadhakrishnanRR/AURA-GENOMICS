import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Activity, Layers, Compass, Target, ArrowRight, Sparkles, ChevronLeft, ChevronRight, Zap, ShieldCheck, Download, Image as ImageIcon } from 'lucide-react';

export const AccordionShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<number>(1);

  const items = [
    {
      id: 1,
      num: '01',
      title: 'Clearing & Imaging Transparency',
      fullTitle: 'Clearing & Imaging Transparency at Cellular Resolution',
      tagline: 'High-speed 3D light-sheet microscopy capturing whole-organism cellular architecture.',
      description:
        'Following administration of a labeled compound, we render tissue structures transparent using advanced DISCO clearing protocols, imaging whole-body bio-distribution at sub-micron resolution without sectioning.',
      metrics: [
        { label: 'Spatial Resolution', value: '0.8 µm' },
        { label: 'Volume Speed', value: '4.2 cm³ / Min' },
        { label: 'Cell Indexing', value: '100% Organism' },
      ],
      icon: Eye,
      gradient: 'from-cyan-500/25 via-blue-600/15 to-slate-950',
      borderColor: 'border-cyan-400/60',
      accentColor: 'text-cyan-300',
      imageUrl: '/images/clearing_imaging.jpg',
      badge: 'DISCO LIGHT-SHEET MICROSCOPY',
    },
    {
      id: 2,
      num: '02',
      title: 'Whole-Body Drug Distribution',
      fullTitle: 'Whole-Body Drug Distribution & Pharmacokinetics',
      tagline: 'Sub-nanomolar compound tracking across primary organ systems in real time.',
      description:
        'Quantifying off-target accumulation in real time. Our imaging pipeline tracks exact drug localization in brain, liver, cardiac, and tumor micro-environments with sub-picomolar sensitivity.',
      metrics: [
        { label: 'Detection Threshold', value: '0.1 nM' },
        { label: 'Tissue Penetration', value: '99.4%' },
        { label: 'Kinetic Window', value: '72h Continuous' },
      ],
      icon: Activity,
      gradient: 'from-emerald-500/25 via-teal-600/15 to-slate-950',
      borderColor: 'border-emerald-400/60',
      accentColor: 'text-emerald-300',
      imageUrl: '/images/drug_distribution.jpg',
      badge: 'SUB-PICOMOLAR PHARMACOKINETICS',
    },
    {
      id: 3,
      num: '03',
      title: 'Multi-Omics Single Cell',
      fullTitle: 'Multi-Omics Single-Cell Transcriptomics Engine',
      tagline: 'Simultaneous profiling of 100,000+ single cells per sample assay.',
      description:
        'Integrating single-cell RNA sequencing with spatial epigenetic methylation markers to uncover rare cell subpopulations driving disease progression and drug resistance.',
      metrics: [
        { label: 'Cells Sequenced', value: '100,000+ / Assay' },
        { label: 'Gene Loci', value: '24,000 Genes' },
        { label: 'Cell Sensitivity', value: '99.98%' },
      ],
      icon: Layers,
      gradient: 'from-purple-500/25 via-indigo-600/15 to-slate-950',
      borderColor: 'border-purple-400/60',
      accentColor: 'text-purple-300',
      imageUrl: '/images/multi_omics.jpg',
      badge: 'SINGLE-CELL TRANSCRIPTOMICS',
    },
    {
      id: 4,
      num: '04',
      title: 'Spatial Tissue Architecture',
      fullTitle: 'Spatial Science & Micro-Neighborhood Mapping',
      tagline: 'Preserving 3D cellular topology in digital organoid twin models.',
      description:
        'Reconstructing complex cellular micro-environments to simulate immunological cell-cell interactions, paracrine signaling cascades, and extracellular matrix remodeling.',
      metrics: [
        { label: '3D Precision', value: 'Sub-micron' },
        { label: 'Niche Mapping', value: '12 Cell Types' },
        { label: 'Digital Sync', value: 'Real-time' },
      ],
      icon: Compass,
      gradient: 'from-violet-500/25 via-purple-600/15 to-slate-950',
      borderColor: 'border-violet-400/60',
      accentColor: 'text-violet-300',
      imageUrl: '/images/spatial_architecture.jpg',
      badge: '3D CELLULAR TOPOLOGY',
    },
    {
      id: 5,
      num: '05',
      title: 'Precision Delivery & LNPs',
      fullTitle: 'Precision Payload Delivery & Engineered LNPs',
      tagline: 'Organ-targeted lipid nanoparticles designed for selective entry.',
      description:
        'Engineered lipid nanoparticle formulations optimized for receptor-mediated binding, facilitating endosomal escape and selective mRNA payload release.',
      metrics: [
        { label: 'LNP Encapsulation', value: '98.6%' },
        { label: 'Endosomal Escape', value: '6.4x Boost' },
        { label: 'Organ Selectivity', value: 'Hepatic & Pulmonary' },
      ],
      icon: Target,
      gradient: 'from-teal-500/25 via-emerald-600/15 to-slate-950',
      borderColor: 'border-teal-400/60',
      accentColor: 'text-teal-300',
      imageUrl: '/images/clearing_imaging.jpg',
      badge: 'LNP FORMULATION ENGINE',
    },
  ];

  const handleNext = () => {
    setActiveId((prev) => (prev === items.length ? 1 : prev + 1));
  };

  const handlePrev = () => {
    setActiveId((prev) => (prev === 1 ? items.length : prev - 1));
  };

  const activeItem = items.find((i) => i.id === activeId) || items[0];

  return (
    <section id="showcase" className="relative py-28 bg-[#060914] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-cyan-500/10 rounded-full blur-[220px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 pill-deeppiction shadow-md">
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

        {/* Step Indicator Pill Navigation */}
        <div className="flex justify-center items-center gap-3">
          {items.map((item) => {
            const isSelected = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all duration-300 flex items-center gap-2 ${
                  isSelected
                    ? 'bg-slate-900 text-cyan-300 border border-cyan-400/60 shadow-[0_0_20px_rgba(0,242,254,0.3)] scale-110'
                    : 'bg-slate-950/80 text-slate-500 hover:text-slate-300 border border-slate-800'
                }`}
              >
                <span>{item.num}</span>
                <span className="hidden md:inline">{item.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Holographic Curved Deck Wrapper with Next / Prev Controls */}
        <div className="relative flex items-center justify-center min-h-[540px]">
          
          {/* Prev Arrow Button */}
          <button
            onClick={handlePrev}
            className="absolute left-0 sm:left-4 z-30 p-3.5 rounded-full glass-panel border border-white/20 text-white hover:border-cyan-400 hover:text-cyan-300 transition-all duration-300 shadow-xl group"
            title="Previous Technology Module"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Active 3D Holographic Card View */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.92, rotateY: -10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.92, rotateY: 10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`w-full max-w-5xl glass-panel p-8 sm:p-12 rounded-3xl border ${activeItem.borderColor} bg-gradient-to-br ${activeItem.gradient} shadow-[0_0_60px_rgba(0,0,0,0.6)] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-20`}
            >
              {/* Left Image Visual Card */}
              <div className="lg:col-span-6 relative">
                <div className="relative h-64 sm:h-84 rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-slate-950">
                  <img
                    src={activeItem.imageUrl}
                    alt={activeItem.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  {/* Badge Overlay */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono bg-slate-950/90 text-cyan-300 border border-cyan-400/40 backdrop-blur-md font-bold">
                    <Zap className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{activeItem.badge}</span>
                  </div>

                  <div className="absolute bottom-4 left-4 text-xs font-mono text-cyan-300 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-cyan-400" />
                    High-Resolution Optical Imaging Render
                  </div>
                </div>
              </div>

              {/* Right Telemetry Details */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                    <span className={`px-3 py-0.5 rounded-full bg-slate-900 border ${activeItem.borderColor} ${activeItem.accentColor} font-bold`}>
                      MODULE {activeItem.num}
                    </span>
                    <span className="text-emerald-400 flex items-center gap-1 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" /> IN-SILICO VERIFIED
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white leading-tight">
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
                <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950/90 border border-white/10 text-xs font-mono">
                  {activeItem.metrics.map((m, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <span className="block text-lg font-display font-bold text-white">{m.value}</span>
                      <span className="text-[10px] font-mono text-slate-300">{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <a
                    href="#pipeline"
                    className="px-6 py-3 rounded-xl font-display font-semibold text-xs text-slate-950 bg-gradient-to-r from-cyan-300 via-teal-200 to-emerald-300 hover:shadow-[0_0_25px_rgba(0,242,254,0.4)] transition-all duration-300 flex items-center gap-2"
                  >
                    <span>Launch In-Silico Pipeline</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#research"
                    className="px-5 py-3 rounded-xl font-mono text-xs font-semibold text-slate-200 glass-panel glass-panel-hover border border-slate-700 flex items-center gap-2"
                  >
                    <Download className="w-4 h-4 text-cyan-300" />
                    <span>Technical Whitepaper</span>
                  </a>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Next Arrow Button */}
          <button
            onClick={handleNext}
            className="absolute right-0 sm:right-4 z-30 p-3.5 rounded-full glass-panel border border-white/20 text-white hover:border-cyan-400 hover:text-cyan-300 transition-all duration-300 shadow-xl group"
            title="Next Technology Module"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>

        </div>

      </div>
    </section>
  );
};
