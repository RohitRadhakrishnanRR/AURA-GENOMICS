import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sliders, RefreshCw, Zap, Sparkles, Check, Flame } from 'lucide-react';
import { DnaCanvas, DnaConfig } from './DnaCanvas';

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
  if (!isOpen) return null;

  const presets = [
    {
      name: 'Default Helix',
      config: { helixTwist: 1.2, particleDensity: 45, energyLevel: 2.5, colorTheme: 'cyan' as const },
    },
    {
      name: 'High Energy Pulse',
      config: { helixTwist: 2.2, particleDensity: 60, energyLevel: 4.8, colorTheme: 'emerald' as const },
    },
    {
      name: 'Dense Genome Matrix',
      config: { helixTwist: 0.8, particleDensity: 75, energyLevel: 3.0, colorTheme: 'violet' as const },
    },
    {
      name: 'Solar Amber Fusion',
      config: { helixTwist: 1.6, particleDensity: 50, energyLevel: 4.0, colorTheme: 'amber' as const },
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          className="glass-panel w-full max-w-5xl rounded-3xl border border-cyan-500/40 bg-slate-950/95 overflow-hidden shadow-[0_0_80px_rgba(0,242,254,0.3)] my-8"
        >
          {/* Modal Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                  3D DNA Sandbox Controls
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
                    REALTIME GPU ENGINE
                  </span>
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  Manipulate molecular parameters to inspect strand physics and energy states.
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full glass-pill text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Modal Body: Split view (Canvas left, Controls right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left: Real-time Canvas Display */}
            <div className="lg:col-span-7 bg-[#050811] relative min-h-[380px] lg:min-h-[500px] flex items-center justify-center p-4 border-b lg:border-b-0 lg:border-r border-slate-800">
              <DnaCanvas config={config} className="w-full h-full rounded-2xl" />
              <div className="absolute top-4 left-4 glass-panel px-3 py-1.5 rounded-lg text-[11px] font-mono text-cyan-300 border border-cyan-500/30">
                <span>ROTATION ANGLE: ACTIVE</span>
              </div>
            </div>

            {/* Right: Controls Panel */}
            <div className="lg:col-span-5 p-6 space-y-6 bg-slate-950 overflow-y-auto">
              
              {/* Presets */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400 flex items-center justify-between uppercase">
                  <span>Quick System Presets</span>
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {presets.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => onChangeConfig(p.config)}
                      className="px-3 py-2 rounded-xl text-xs font-mono text-slate-300 bg-slate-900 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300 transition-all text-left truncate"
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 1: Helix Twist */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Helix Twist Ratio</span>
                  <span className="text-cyan-400 font-bold">{config.helixTwist.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.1"
                  value={config.helixTwist}
                  onChange={(e) => onChangeConfig({ helixTwist: parseFloat(e.target.value) })}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              {/* Slider 2: Particle Density */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Base Pair Density</span>
                  <span className="text-emerald-400 font-bold">{config.particleDensity} Pairs</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="75"
                  step="5"
                  value={config.particleDensity}
                  onChange={(e) => onChangeConfig({ particleDensity: parseInt(e.target.value) })}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
              </div>

              {/* Slider 3: Energy Pulse */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Energy Field Intensity</span>
                  <span className="text-violet-400 font-bold">{config.energyLevel.toFixed(1)} kW</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="0.5"
                  value={config.energyLevel}
                  onChange={(e) => onChangeConfig({ energyLevel: parseFloat(e.target.value) })}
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
                      cyan: 'bg-cyan-500 border-cyan-400',
                      emerald: 'bg-emerald-500 border-emerald-400',
                      violet: 'bg-violet-500 border-violet-400',
                      amber: 'bg-amber-500 border-amber-400',
                    };
                    const isSelected = config.colorTheme === theme;
                    return (
                      <button
                        key={theme}
                        onClick={() => onChangeConfig({ colorTheme: theme })}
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
                    onChangeConfig({
                      helixTwist: 1.2,
                      particleDensity: 45,
                      energyLevel: 2.5,
                      colorTheme: 'cyan',
                    })
                  }
                  className="px-4 py-2 rounded-xl text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset All</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl font-display font-semibold text-xs text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 shadow-[0_0_20px_rgba(0,242,254,0.3)]"
                >
                  Apply & Close Sandbox
                </button>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
