import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Dna, Send, CheckCircle2, Globe, Shield, ArrowUpRight, Cpu, Sparkles } from 'lucide-react';

export const FooterCTA: React.FC = () => {
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const nodes = [
    { city: 'Boston', ping: '12ms', status: 'ONLINE' },
    { city: 'Zurich', ping: '24ms', status: 'ONLINE' },
    { city: 'Tokyo', ping: '45ms', status: 'ONLINE' },
    { city: 'San Francisco', ping: '8ms', status: 'ONLINE' },
  ];

  return (
    <footer id="contact" className="relative pt-24 pb-12 bg-[#03050C] border-t border-slate-800/80 overflow-hidden">
      {/* Glow highlight background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">
        
        {/* Main CTA Container */}
        <div className="glass-panel p-8 sm:p-14 rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-950 via-[#0A1224] to-slate-950 shadow-[0_0_60px_rgba(0,242,254,0.15)] relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Headline */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-cyan-500/30 text-xs font-mono text-cyan-300">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>ENTERPRISE PARTNERSHIPS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
                Accelerate Your Next <br />
                <span className="text-gradient-cyan">Molecular Breakthrough</span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base font-light">
                Schedule a confidential technical briefing and deploy Aura Genomics exascale models to your therapeutic pipeline.
              </p>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 text-center space-y-3"
                >
                  <div className="w-12 h-12 rounded-full bg-cyan-500/20 text-cyan-400 mx-auto flex items-center justify-center border border-cyan-500/40">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-white">Access Request Dispatched</h3>
                  <p className="text-xs font-mono text-cyan-300">
                    Confirmation sent to <span className="text-white font-bold">{email}</span>. A senior computational biologist will contact your team within 4 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setEmail('');
                      setInstitution('');
                    }}
                    className="mt-2 text-xs font-mono text-slate-400 underline hover:text-white"
                  >
                    Submit Another Request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">
                      Institutional Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="dr.curie@biotech-institute.org"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">
                      Organization / Institute Name
                    </label>
                    <input
                      type="text"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="Stanford Genomics Center / Genentech"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-6 rounded-xl font-display font-semibold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:shadow-[0_0_30px_rgba(0,242,254,0.4)] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <span className="font-mono text-xs text-slate-950 flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin"></span>
                        DISPATCHING SECURE HANDSHAKE...
                      </span>
                    ) : (
                      <>
                        <span>Request Partner Access & Demo</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

        {/* Global Cluster Node Status Badges */}
        <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-mono text-slate-400 flex items-center gap-2">
              <Globe className="w-4 h-4 text-cyan-400" />
              GLOBAL COMPUTE CLUSTER TELEMETRY
            </span>
            <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              ALL 4 REGIONAL FOUNDRIES ONLINE
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
            {nodes.map((node, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between">
                <div>
                  <span className="block text-slate-200 font-bold">{node.city}</span>
                  <span className="text-[10px] text-slate-400">Latency {node.ping}</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                  {node.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Navigation & Copyright */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-3">
            <Dna className="w-5 h-5 text-cyan-400" />
            <span className="text-slate-200 font-display font-bold">AURA GENOMICS</span>
            <span>© {new Date().getFullYear()} Aura Synthetic Biology Inc. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Security & HIPAA</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Publications</a>
            <a href="#" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
