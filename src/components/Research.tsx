import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, ExternalLink, BookOpen, Sparkles, Check, Copy, X } from 'lucide-react';

export interface ResearchPaper {
  id: string;
  title: string;
  journal: string;
  year: string;
  authors: string;
  doi: string;
  citation: string;
  abstract: string;
  downloads: string;
  tags: string[];
  pdfSize: string;
  imageUrl: string;
}

export const Research: React.FC = () => {
  const [selectedPaper, setSelectedPaper] = useState<ResearchPaper | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Local bulletproof images
  const papers: ResearchPaper[] = [
    {
      id: 'paper-1',
      title: 'De-Novo Protein Structure Design via Latent Diffusion Quantum Energy Models',
      journal: 'Nature Biotechnology',
      year: '2025',
      authors: 'Dr. Evelyn Vance, Dr. Marcus Thorne, et al.',
      doi: '10.1038/s41587-025-0218-z',
      citation: 'Vance, E., Thorne, M. et al. De-Novo Protein Design via Latent Diffusion Energy Models. Nat Biotechnol 43, 812–824 (2025).',
      abstract:
        'We present a generative latent diffusion architecture integrated with quantum mechanical electrostatics that designs sub-angstrom functional enzymes without relying on homologous structural templates. Tested across 40 custom catalytic targets.',
      downloads: '14.2k',
      tags: ['Protein Design', 'Generative Diffusion', 'Quantum Chemistry'],
      pdfSize: '3.4 MB',
      imageUrl: '/images/de_novo_protein.jpg',
    },
    {
      id: 'paper-2',
      title: 'Eliminating Off-Target Cleavage in CRISPR-Cas13 via Multi-Modal Transformer Predictions',
      journal: 'Cell Genomics & Systems',
      year: '2025',
      authors: 'Dr. Alexander Chen, Dr. Sofia Rostova, et al.',
      doi: '10.1016/j.cell.2025.04.019',
      citation: 'Chen, A., Rostova, S. et al. Zero Off-Target CRISPR-Cas13 Editing. Cell Syst 16, 401–418 (2025).',
      abstract:
        'A comprehensive benchmark of 3 billion genomic loci demonstrating zero off-target cleavage events using machine-learning optimized gRNA constructs in human primary somatic cells.',
      downloads: '18.9k',
      tags: ['CRISPR-Cas13', 'gRNA Design', 'Off-Target Safety'],
      pdfSize: '4.1 MB',
      imageUrl: '/images/crispr_targeting.jpg',
    },
    {
      id: 'paper-3',
      title: 'Exascale Molecular Docking Simulations for Allosteric Kinase Inhibitors',
      journal: 'Journal of Computational Chemistry',
      year: '2026',
      authors: 'Dr. Hiroshi Tanaka, Dr. Sarah Jenkins, et al.',
      doi: '10.1002/jcc.27890',
      citation: 'Tanaka, H., Jenkins, S. et al. Exascale Docking for Allosteric Kinase Inhibitors. J Comput Chem 47, 112–129 (2026).',
      abstract:
        'Virtual screening of 1.2 billion small-molecule candidates across GPU clusters achieving sub-picomolar binding affinity predictions validated through X-ray crystallography.',
      downloads: '9.4k',
      tags: ['Exascale Docking', 'Kinase Inhibitors', 'Virtual Screening'],
      pdfSize: '2.8 MB',
      imageUrl: '/images/quantum_docking.jpg',
    },
    {
      id: 'paper-4',
      title: 'Targeted Epigenetic Demethylation via dCas9-Tet1 Catalytic Domain Fusions',
      journal: 'Science Translational Medicine',
      year: '2025',
      authors: 'Dr. Elena Rostova, Dr. James Sterling, et al.',
      doi: '10.1126/scitranslmed.adg4412',
      citation: 'Rostova, E., Sterling, J. et al. Targeted Epigenetic Demethylation. Sci Transl Med 17, eadg4412 (2025).',
      abstract:
        'Reversing age-associated promoter hypermethylation in hepatic and cardiac stem cells. Demonstrates 88.5% restoration of youthful transcriptomic expression profiles.',
      downloads: '11.6k',
      tags: ['Epigenetics', 'dCas9-Tet1', 'Cellular Reperfusion'],
      pdfSize: '5.2 MB',
      imageUrl: '/images/epigenetics.jpg',
    },
  ];

  const handleCopyCitation = (paper: ResearchPaper) => {
    navigator.clipboard.writeText(paper.citation);
    setCopiedId(paper.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="research" className="relative py-28 deeppiction-section-gradient-violet overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 pill-deeppiction shadow-md">
            <BookOpen className="w-3.5 h-3.5 text-indigo-300" />
            <span>SCIENTIFIC LITERATURE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            Peer-Reviewed <br />
            <span className="text-gradient-sky">Publications & Whitepapers</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light">
            Our computational biology methods and clinical trial data are published in leading peer-reviewed scientific journals.
          </p>
        </div>

        {/* Papers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {papers.map((paper) => (
            <div
              key={paper.id}
              className="glass-panel p-8 rounded-3xl border border-white/20 hover:border-indigo-400/50 transition-all duration-300 flex flex-col justify-between space-y-6 group shadow-2xl overflow-hidden relative"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 rounded-full text-[11px] font-mono bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 font-bold">
                    {paper.journal} ({paper.year})
                  </span>
                  <span className="text-xs font-mono text-slate-300 flex items-center gap-1">
                    <Download className="w-3.5 h-3.5 text-cyan-300" />
                    {paper.downloads} Reads
                  </span>
                </div>

                <div className="relative h-28 rounded-2xl overflow-hidden border border-white/10 my-2 bg-slate-900">
                  <img
                    src={paper.imageUrl}
                    alt={paper.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                </div>

                <h3 className="text-xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                  {paper.title}
                </h3>

                <p className="text-xs font-mono text-slate-400">
                  {paper.authors}
                </p>

                <p className="text-slate-200 text-sm font-light leading-relaxed line-clamp-2">
                  {paper.abstract}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {paper.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 text-[11px] font-mono border border-slate-800"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => setSelectedPaper(paper)}
                  className="text-xs font-mono text-cyan-300 hover:text-cyan-200 font-semibold flex items-center gap-1.5"
                >
                  <FileText className="w-4 h-4" />
                  <span>Read Abstract & Citation</span>
                </button>

                <button
                  onClick={() => handleCopyCitation(paper)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors"
                >
                  {copiedId === paper.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy Citation</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Abstract Modal */}
      <AnimatePresence>
        {selectedPaper && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel w-full max-w-2xl p-8 rounded-3xl border border-indigo-400/40 bg-slate-950 relative space-y-6 shadow-[0_0_60px_rgba(128,157,255,0.3)]"
            >
              <button
                onClick={() => setSelectedPaper(null)}
                className="absolute top-6 right-6 p-2 rounded-full glass-pill text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <span className="text-xs font-mono text-cyan-300">
                  PUBLISHED IN {selectedPaper.journal.toUpperCase()} ({selectedPaper.year})
                </span>
                <h3 className="text-2xl font-display font-bold text-white">{selectedPaper.title}</h3>
                <p className="text-xs font-mono text-slate-400">{selectedPaper.authors}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <span className="text-xs font-mono text-slate-400 block uppercase">Abstract Summary</span>
                <p className="text-slate-200 text-sm font-light leading-relaxed">{selectedPaper.abstract}</p>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 space-y-2 text-xs font-mono text-indigo-200">
                <span className="text-slate-400 block">Full Citation & DOI:</span>
                <p className="text-white font-medium">{selectedPaper.citation}</p>
                <p className="text-cyan-300">DOI: {selectedPaper.doi}</p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => handleCopyCitation(selectedPaper)}
                  className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs font-mono flex items-center gap-2"
                >
                  <Copy className="w-4 h-4 text-cyan-300" />
                  <span>Copy BibTeX / Citation</span>
                </button>

                <button
                  onClick={() => setSelectedPaper(null)}
                  className="px-6 py-2.5 rounded-xl font-display font-semibold text-xs text-slate-950 bg-gradient-to-r from-cyan-300 to-emerald-300"
                >
                  Close Paper
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
