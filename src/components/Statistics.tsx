import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Clock, DollarSign, Shield, Activity, BarChart3 } from 'lucide-react';

export const Statistics: React.FC = () => {
  const [activeDomain, setActiveDomain] = useState<'oncology' | 'rare' | 'vaccines'>('oncology');

  const domainData = {
    oncology: {
      metrics: [
        { label: 'Oncolytic Specificity', value: '99.94%', delta: '+14.2% vs Industry Standard' },
        { label: 'Tumor Penetration Rate', value: '84.6%', delta: 'Sub-nanometer precision' },
        { label: 'Clinical Phase I Speed', value: '4.2 Months', delta: '72% time reduction' },
        { label: 'Patented Oncogenic Targets', value: '48 Compounds', delta: 'US & EU Patents' },
      ],
      chartProgress: [95, 88, 92, 98],
      labels: ['KRAS Target', 'TP53 Mutants', 'EGFR-vIII', 'HER2 Exon-20'],
    },
    rare: {
      metrics: [
        { label: 'Gene Vector Rescue Rate', value: '96.2%', delta: '+28.4% transduction' },
        { label: 'Off-target Rejections', value: '< 0.001%', delta: 'Zero immune cascades' },
        { label: 'In-vivo Stabilization', value: '18 Months', delta: 'Extended therapeutic window' },
        { label: 'Orphan Drug Candidates', value: '32 Pipelines', delta: 'FDA Fast Track Eligible' },
      ],
      chartProgress: [91, 96, 89, 94],
      labels: ['SMA Type 1', 'Huntington HTT', 'CFTR Delta508', 'Duchenne Exon51'],
    },
    vaccines: {
      metrics: [
        { label: 'Neutralizing Antibody Titers', value: '1:10,240', delta: 'High immunogenicity' },
        { label: 'Cold-Chain Stability', value: '25 °C', delta: 'Room temp for 6 months' },
        { label: 'Synthesized Vaccine Construct', value: '72 Hours', delta: 'Pathogen-to-formula' },
        { label: 'Global Doses Projected', value: '500 Million', delta: 'Scalable bioreactor model' },
      ],
      chartProgress: [98, 92, 94, 96],
      labels: ['Pan-Sarbecovirus', 'Universal Influenza', 'Malaria CS Protein', 'Zika Vector'],
    },
  };

  const currentDomain = domainData[activeDomain];

  return (
    <section id="impact" className="relative py-24 bg-[#070B18] overflow-hidden">
      {/* Background glow circle */}
      <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] bg-violet-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-violet-500/30 text-xs font-mono text-violet-300">
            <TrendingUp className="w-3.5 h-3.5 text-violet-400" />
            <span>GLOBAL BIO-IMPACT & METRICS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Quantifiable Impact Across <br />
            <span className="text-gradient-violet">Therapeutic Domains</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Real-world performance metrics validated through peer-reviewed research and partner clinical trials.
          </p>
        </div>

        {/* Domain Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(['oncology', 'rare', 'vaccines'] as const).map((key) => {
            const names = {
              oncology: 'Oncology Therapeutics',
              rare: 'Rare Genetic Diseases',
              vaccines: 'Synthetic Vaccines & mRNA',
            };
            const isActive = activeDomain === key;
            return (
              <button
                key={key}
                onClick={() => setActiveDomain(key)}
                className={`px-5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-violet-500 text-white shadow-[0_0_25px_rgba(124,58,237,0.4)] border border-violet-400'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {names[key]}
              </button>
            );
          })}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {currentDomain.metrics.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-violet-500/40 space-y-2"
            >
              <span className="text-xs font-mono text-slate-400 block">{item.label}</span>
              <span className="text-3xl font-display font-bold text-gradient-violet block">{item.value}</span>
              <span className="text-[11px] font-mono text-emerald-400 block">{item.delta}</span>
            </motion.div>
          ))}
        </div>

        {/* Visual Benchmark Bar Simulator HUD */}
        <div className="glass-panel p-8 rounded-3xl border border-violet-500/20 bg-slate-950/90 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-violet-400 text-xs font-mono">
              <BarChart3 className="w-4 h-4" />
              <span>LIVE BENCHMARK TELEMETRY</span>
            </div>
            <h3 className="text-2xl font-display font-bold text-white">
              Target Specificity & In-Silico Binding Performance
            </h3>
            <p className="text-slate-300 text-sm font-light leading-relaxed">
              Comparative affinity index against known reference databases. Aura models achieve structural stability scores exceeding 90th percentile thresholds.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {currentDomain.labels.map((label, idx) => {
              const val = currentDomain.chartProgress[idx];
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">{label}</span>
                    <span className="text-violet-400 font-bold">{val}% Benchmark Match</span>
                  </div>
                  <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${val}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.1 }}
                      className="h-full bg-gradient-to-r from-violet-500 via-purple-400 to-cyan-400 rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
