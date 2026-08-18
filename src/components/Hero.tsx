import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sliders, ShieldCheck, Cpu, Database, Activity, Box } from 'lucide-react';
import { DnaCanvas, DnaConfig } from './DnaCanvas';

/**
 * Hero Section — Aura Genomics Platform
 * Features real-time 3D DNA Canvas render, interactive telemetry HUD, and ambient lighting.
 */
interface HeroProps {
  dnaConfig: Partial<DnaConfig>;
  onOpenSandbox: () => void;
}

export const Hero: React.FC<HeroProps> = ({ dnaConfig, onOpenSandbox }) => {
  return (
    <section className="relative min-h-[94vh] pt-36 pb-24 flex flex-col justify-between overflow-hidden deeppiction-hero-gradient">
      
      {/* Drifting Soft Ambient Background Orbs */}
      <div className="absolute top-12 left-1/4 w-[600px] h-[600px] rounded-full bg-sky-500/15 blur-[160px] pointer-events-none animate-bokeh-1" />
      <div className="absolute bottom-10 right-1/4 w-[550px] h-[550px] rounded-full bg-indigo-500/15 blur-[170px] pointer-events-none animate-bokeh-2" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] rounded-full bg-teal-400/10 blur-[150px] pointer-events-none animate-bokeh-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start space-y-7"
          >
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2.5 pill-deeppiction shadow-xl">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
              <span>SYNTHETIC GENOMICS & MOLECULAR PLATFORM</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-extrabold leading-[1.08] tracking-tight text-white">
              Engineering the Code of <br />
              <span className="text-gradient-hero">Cellular Life</span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-200/95 max-w-xl font-light leading-relaxed">
              From whole-organism tissue clearing to single-molecule CRISPR editing. Accelerating drug discovery through petascale AI models and 3D molecular structure synthesis.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#pipeline"
                className="group relative px-7 py-3.5 rounded-xl font-display font-semibold text-sm text-slate-950 bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400 hover:shadow-[0_0_30px_rgba(2,132,199,0.35)] transition-all duration-300 flex items-center gap-2.5"
              >
                <span>Explore Research Pipeline</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenSandbox}
                className="px-6 py-3.5 rounded-xl font-mono text-xs font-semibold text-white glass-panel glass-panel-hover border border-white/20 flex items-center gap-2 group"
              >
                <Sliders className="w-4 h-4 text-sky-400 group-hover:rotate-180 transition-transform duration-500" />
                <span>Conformation Studio</span>
              </button>
            </div>

            {/* Feature Checkmarks */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 w-full max-w-xl text-xs font-mono text-slate-200">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>In-Silico Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Exascale AI Engine</span>
              </div>
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-indigo-300 shrink-0" />
                <span>4.2M+ Genomes</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3D Interactive DNA Canvas Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative w-full h-[460px] sm:h-[540px] flex items-center justify-center rounded-3xl overflow-hidden bg-slate-950/80 border border-white/20 shadow-[0_0_60px_rgba(0,0,0,0.5)]"
          >
            {/* Interactive 3D Canvas */}
            <DnaCanvas config={dnaConfig} className="w-full h-full relative z-10" />

            {/* HUD Telemetry Card (Top Left) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="absolute top-6 left-4 sm:left-6 glass-panel px-4 py-3 rounded-xl border border-white/25 text-xs font-mono backdrop-blur-md shadow-xl pointer-events-none z-20"
            >
              <div className="flex items-center gap-2 text-sky-400 font-semibold mb-1">
                <Activity className="w-3.5 h-3.5 animate-pulse" />
                <span>SUB-ANGSTROM TELEMETRY</span>
              </div>
              <div className="text-[11px] text-slate-200 space-y-0.5">
                <p>Pitch Ratio: <span className="text-sky-300 font-bold">{dnaConfig.helixTwist ?? 1.2}x</span></p>
                <p>Base Density: <span className="text-emerald-300 font-bold">{dnaConfig.particleDensity ?? 45} bp</span></p>
                <p>Conformation: <span className="text-indigo-300 font-bold">B-DNA Active</span></p>
              </div>
            </motion.div>

            {/* HUD Telemetry Card (Bottom Right) */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-6 right-4 sm:right-6 glass-panel px-4 py-3 rounded-xl border border-emerald-400/30 text-xs font-mono backdrop-blur-md shadow-xl pointer-events-none z-20"
            >
              <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-1">
                <Box className="w-3.5 h-3.5 animate-bounce" />
                <span>CRISPR DOCKING</span>
              </div>
              <div className="text-[11px] text-slate-200">
                <p>Structure: <span className="text-amber-300 font-bold">Sub-Angstrom</span></p>
                <p>Binding Precision: <span className="text-emerald-300 font-bold">99.94%</span></p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Ticker Bar */}
      <div className="w-full mt-12 border-y border-white/15 bg-slate-950/90 backdrop-blur-xl py-4 z-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <span className="block text-2xl font-display font-bold text-white">4.2M+</span>
            <span className="text-xs font-mono text-slate-300">Genomic Sequences Processed</span>
          </div>
          <div>
            <span className="block text-2xl font-display font-bold text-sky-400">99.94%</span>
            <span className="text-xs font-mono text-slate-300">Off-Target Safety Score</span>
          </div>
          <div>
            <span className="block text-2xl font-display font-bold text-emerald-300">&lt; 14 Days</span>
            <span className="text-xs font-mono text-slate-300">Lead Candidate Synthesis</span>
          </div>
          <div>
            <span className="block text-2xl font-display font-bold text-indigo-300">120+</span>
            <span className="text-xs font-mono text-slate-300">Clinical Patents Filed</span>
          </div>
        </div>
      </div>

    </section>
  );
};
