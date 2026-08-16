import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Innovation } from './components/Innovation';
import { AccordionShowcase } from './components/AccordionShowcase';
import { RadialResearchMatrix } from './components/RadialResearchMatrix';
import { Pipeline } from './components/Pipeline';
import { Capabilities } from './components/Capabilities';
import { Statistics } from './components/Statistics';
import { Research } from './components/Research';
import { FooterCTA } from './components/FooterCTA';
import { DnaSandboxModal } from './components/DnaSandboxModal';
import { DnaConfig } from './components/DnaCanvas';

export function App() {
  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [dnaConfig, setDnaConfig] = useState<DnaConfig>({
    helixTwist: 1.2,
    particleDensity: 45,
    energyLevel: 2.5,
    colorTheme: 'cyan',
    interactiveMouse: true,
  });

  const handleUpdateConfig = (newPartial: Partial<DnaConfig>) => {
    setDnaConfig((prev) => ({ ...prev, ...newPartial }));
  };

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black">
      {/* Sticky Header Navbar */}
      <Navbar onOpenSandbox={() => setSandboxOpen(true)} />

      {/* Main Page Content */}
      <main>
        {/* Hero Section with Interactive 3D DNA Canvas */}
        <Hero dnaConfig={dnaConfig} onOpenSandbox={() => setSandboxOpen(true)} />

        {/* Innovation & About Section */}
        <Innovation />

        {/* DeepPiction Style Multiscale Accordion Showcase */}
        <AccordionShowcase />

        {/* Dribbble Style Radial Research Matrix */}
        <RadialResearchMatrix />

        {/* In-Silico Molecular Pipeline Section */}
        <Pipeline />

        {/* Enterprise Capabilities Section */}
        <Capabilities />

        {/* Bio-Impact Statistics & Metrics Section */}
        <Statistics />

        {/* Peer-Reviewed Publications & Research Section */}
        <Research />
      </main>

      {/* Footer & Final Access Request CTA */}
      <FooterCTA />

      {/* 3D DNA Interactive Control Sandbox Modal */}
      <DnaSandboxModal
        isOpen={sandboxOpen}
        onClose={() => setSandboxOpen(false)}
        config={dnaConfig}
        onChangeConfig={handleUpdateConfig}
      />
    </div>
  );
}

export default App;
