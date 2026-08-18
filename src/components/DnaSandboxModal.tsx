import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sliders, RefreshCw, Sparkles, Check, Box, Eye, Layers } from 'lucide-react';
import { DnaCanvas, DnaConfig } from './DnaCanvas';
import { MoleculeViewer3D } from './MoleculeViewer3D';

interface DnaSandboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: DnaConfig;
  onChangeConfig: (newConfig: Partial<DnaConfig>) => void;
}

export const DnaSandboxModal: React.FC<DnaSandboxModalProps> = ({
  isOpen,
  onClose,
  config,
  onChangeConfig,
}) => {
  const [activeTab, setActiveTab] = useState<'dna' | 'molecule'>('dna');
  const [localConfig, setLocalConfig] = useState<DnaConfig>(config);

  useEffect(() => {
    setLocalConfig(config);
  }, [config]);

  if (!isOpen) return null;

  const handleUpdate = (partial: Partial<DnaConfig>) => {
    const updated = { ...localConfig, ...partial };
    setLocalConfig(updated);
    onChangeConfig(partial);
  };

  const presets = [
    {
      name: 'B-DNA Conformation',
      config: { helixTwist: 1.2, particleDensity: 45, energyLevel: 2.5, colorTheme: 'cyan' as const, renderMode: 'solid' as const },
    },
    {
      name: 'Holographic Wireframe Grid',
      config: { helixTwist: 2.2, particleDensity: 60, energyLevel: 4.8, colorTheme: 'emerald' as const, renderMode: 'wireframe' as const },
    },
    {
      name: 'Atomic Cloud Array',
      config: { helixTwist: 0.8, particleDensity: 75, energyLevel: 3.0, colorTheme: 'violet' as const, renderMode: 'points' as const },
    },
    {
      name: 'Solar Energy State',
      config: { helixTwist: 1.6, particleDensity: 50, energyLevel: 4.0, colorTheme: 'amber' as const, renderMode: 'solid' as const },
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          className="glass-panel w-full max-w-5xl rounded-3xl border border-sky-500/30 bg-slate-950/95 overflow-hidden shadow-[0_0_80px_rgba(2,132,199,0.25)] my-8"
        >
          {/* Modal Header */}
          <div className="p-6 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/60">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/30">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                  Genomic Conformation Studio
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30">
                    IN-SILICO SIMULATOR
                  </span>
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  Inspect molecular geometry, binding energetics, and sub-angstrom conformation.
                </p>
              </div>
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center gap-2 bg-slate-900/90 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setActiveTab('dna')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                  activeTab === 'dna' ? 'bg-sky-500 text-slate-950 shadow-md font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Genomic Double Helix
              </button>
              <button
                onClick={() => setActiveTab('molecule')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                  activeTab === 'molecule' ? 'bg-sky-500 text-slate-950 shadow-md font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Molecular Assembly
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full glass-pill text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left 3D Viewport */}
            <div className="lg:col-span-7 bg-[#030712] relative min-h-[380px] lg:min-h-[520px] flex items-center justify-center p-4 border-b lg:border-b-0 lg:border-r border-slate-800">
              {activeTab === 'dna' ? (
                <>
                  <DnaCanvas config={localConfig} className="w-full h-full rounded-2xl" />
                  <div className="absolute top-4 left-4 glass-panel px-3 py-1.5 rounded-lg text-[11px] font-mono text-sky-300 border border-sky-500/30">
                    <span>
                      STRUCTURE VIEW: {localConfig.renderMode === 'wireframe' ? 'SURFACE HOLOGRAM WIREFRAME' : localConfig.renderMode === 'points' ? 'ATOMIC POINT ARRAY' : 'VOLUMETRIC PBR MESH'}
                    </span>
                  </div>
                </>
              ) : (
                <MoleculeViewer3D className="w-full h-full" />
              )}
            </div>

            {/* Right Controls Panel */}
            <div className="lg:col-span-5 p-6 space-y-6 bg-slate-950 overflow-y-auto max-h-[540px]">
              
              {/* Presets */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400 flex items-center justify-between uppercase">
                  <span>Conformation Presets</span>
                  <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {presets.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => handleUpdate(p.config)}
                      className="px-3 py-2 rounded-xl text-xs font-mono text-slate-300 bg-slate-900 border border-slate-800 hover:border-sky-500/40 hover:text-sky-300 transition-all text-left truncate"
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Render Mode Switcher */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400 uppercase block">
                  Surface & Mesh Representation
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'solid', label: 'Volumetric PBR', icon: Box },
                    { id: 'wireframe', label: 'Surface Hologram', icon: Eye },
                    { id: 'points', label: 'Atomic Array', icon: Layers },
                  ].map((mode) => {
                    const Icon = mode.icon;
                    const isSelected = (localConfig.renderMode ?? 'solid') === mode.id;
                    return (
                      <button
                        key={mode.id}
                        onClick={() => handleUpdate({ renderMode: mode.id as any })}
                        className={`p-2.5 rounded-xl border text-[11px] font-mono flex flex-col items-center gap-1 transition-all ${
                          isSelected
                            ? 'bg-sky-500/30 text-sky-100 border-sky-400 font-bold shadow-[0_0_15px_rgba(2,132,199,0.3)] scale-[1.03]'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{mode.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Slider 1: Helical Pitch */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Helical Pitch Ratio</span>
                  <span className="text-sky-400 font-bold">{localConfig.helixTwist.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.02"
                  value={localConfig.helixTwist}
                  onChange={(e) => handleUpdate({ helixTwist: parseFloat(e.target.value) })}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
                />
              </div>

              {/* Slider 2: Base Pair Density */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Base Pair Density</span>
                  <span className="text-emerald-400 font-bold">{localConfig.particleDensity} Pairs</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="75"
                  step="1"
                  value={localConfig.particleDensity}
                  onChange={(e) => handleUpdate({ particleDensity: parseInt(e.target.value) })}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
              </div>

              {/* Slider 3: Energy Field */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Energetic Field Pulse</span>
                  <span className="text-violet-400 font-bold">{localConfig.energyLevel.toFixed(1)} kW</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="0.1"
                  value={localConfig.energyLevel}
                  onChange={(e) => handleUpdate({ energyLevel: parseFloat(e.target.value) })}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-400"
                />
              </div>


              {/* Color Theme Selector */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400 uppercase block">
                  Bioluminescent Spectrum
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(['cyan', 'emerald', 'violet', 'amber'] as const).map((theme) => {
                    const themeColors = {
                      cyan: 'bg-sky-500 border-sky-400',
                      emerald: 'bg-emerald-500 border-emerald-400',
                      violet: 'bg-violet-500 border-violet-400',
                      amber: 'bg-amber-500 border-amber-400',
                    };
                    const isSelected = localConfig.colorTheme === theme;
                    return (
                      <button
                        key={theme}
                        onClick={() => handleUpdate({ colorTheme: theme })}
                        className={`h-10 rounded-xl flex items-center justify-center transition-all ${
                          themeColors[theme]
                        } ${isSelected ? 'ring-2 ring-white scale-105 shadow-md' : 'opacity-60 hover:opacity-100'}`}
                      >
                        {isSelected && <Check className="w-4 h-4 text-slate-950 font-bold" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action buttons footer */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() =>
                    handleUpdate({
                      helixTwist: 1.2,
                      particleDensity: 45,
                      energyLevel: 2.5,
                      colorTheme: 'cyan',
                      renderMode: 'solid',
                    })
                  }
                  className="px-4 py-2 rounded-xl text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset Conformation</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl font-display font-semibold text-xs text-slate-950 bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400 shadow-[0_0_20px_rgba(2,132,199,0.3)]"
                >
                  Apply & Exit Studio
                </button>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
