# Aura Genomics — Synthetic Biology & Molecular Intelligence Platform

A high-performance, animation-driven biotechnology landing page and molecular simulation suite engineered with React 18, TypeScript, Three.js, HTML5 Canvas 3D particle rendering, Tailwind CSS, Framer Motion, and Vite.

---

## Overview and Platform Capabilities

Aura Genomics is an enterprise computational biology platform engineered for in-silico genomic sequencing, CRISPR target editing, and de-novo protein structure synthesis. The application features real-time 3D visual models, interactive conformation controls, and scientific telemetry dashboards.

### Core Interactive Features:

1. **Interactive 3D DNA Canvas Engine**:
   - Real-time $Z$-sorted 3D depth calculations for double-helix base pairs and hydrogen bond rungs.
   - B-DNA conformation modeling with distinct major and minor groove structural geometry.
   - High-DPI retina display scaling (`window.devicePixelRatio`) for razor-sharp rendering on 4K displays.
   - Interactive mouse rotation and tilt inertia.

2. **Genomic Conformation Studio Modal**:
   - Real-time control drawer allowing users to adjust Helical Pitch Ratio, Base Pair Density, Energetic Field Pulse, and Bioluminescent Color Themes (*Bioluminescent Cyan*, *Emerald Teal*, *Violet Fuchsia*, *Solar Amber*).
   - **Multiple 3D Representation Modes**:
     - **Volumetric PBR**: Solid 3D nucleotide spheres and volumetric cylinder rungs.
     - **Surface Hologram**: High-contrast glowing neon cyan wireframe grid.
     - **Atomic Array**: 3D atomic point-cloud representation.

3. **Science & Innovation HUD**:
   - Tabbed showcase featuring **Epigenomic Cell Reprogramming & Mapping** as the primary default locus, alongside CRISPR-Cas13 AI targeting and De-Novo Protein Synthesis.
   - Interactive benchmark comparison toggle comparing *Aura In-Silico Engine* (14 Days) vs. *Traditional Wet-Lab* (4.5 Years).

4. **3D Holographic Technology Module Showcase Deck**:
   - Interactive 3D depth card deck (01 to 05) showcasing tissue clearing, bio-distribution, single-cell multi-omics, spatial tissue architecture, and lipid nanoparticle (LNP) delivery with 3D rotation curves and next/prev navigation.

5. **Research Focus Areas & 3D Domain Models**:
   - Modern domain selection matrix connecting computational core algorithms to **Agrigenomics**, **Synthetic Microbiome**, **Immuno-Oncology**, **Complex Polygenic Diseases**, and **Single-Cell Transcriptomics** with live 3D WebGL domain model previews.

6. **In-Silico Molecular Pipeline & 3D WebGL Viewport**:
   - 4-stage genomic discovery pipeline stepper featuring a **permanently fixed 3D Molecule WebGL Viewport** (`MoleculeViewer3D.tsx`) with zero flickering on stage transitions.
   - Interactive atom rendering modes (*Ball & Stick*, *Spacefill*, *Ribbon Mesh*).
   - Atom legend panel (*Carbon*, *Nitrogen*, *Oxygen*, *Phosphorus*) cleanly enclosed inside the card.
   - Preset molecular structures: **CRISPR-Cas9 Endonuclease** and **Synthetic tRNA Synthetase**.

7. **Global Bio-Impact & Telemetry Dashboard**:
   - Interactive metric cards and live benchmark progress bar HUD displaying target specificity, tumor penetration, and transduction efficiency across therapeutic domains.

8. **Enterprise Capabilities & Peer-Reviewed Literature**:
   - Specification drawer for petascale AI assembly, single-cell transcriptomics, and de-novo protein design.
   - Peer-reviewed whitepaper repository (*Nature Biotechnology*, *Cell Genomics*) with abstract popups, DOI links, and one-click citation copying.

9. **Enterprise Partnerships & Global Cluster Status**:
   - Interactive partner access request form with real-time latency telemetry for global compute nodes (*Boston*, *Zurich*, *Tokyo*, *San Francisco*).

10. **Smooth Navigation Architecture**:
    - Global smooth scroll behavior (`scroll-behavior: smooth; scroll-padding-top: 5.5rem;`) with fixed navbar offset handlers to ensure section titles line up beneath the header.

---

## Architecture & Visual Identity

### Visual Identity and Atmospheric Architecture
The visual identity draws inspiration from cutting-edge biotechnology interfaces (such as DeepPiction and structural biology tools). The color system uses a dark obsidian base (`#030712`, `#060914`) paired with soft periwinkle ambient gradients (`#9AB6EB`), electric cyan (`#00F2FE`), and emerald green (`#10B981`) bioluminescent accents. Glassmorphism paneling with subtle borders (`border-white/20`) provides visual hierarchy without clutter.

### Typography System
- **Headlines**: Outfit (clean geometric sans-serif for clarity).
- **Body & Controls**: Plus Jakarta Sans (high-legibility body font for enterprise web applications).
- **Scientific Data & Telemetry**: JetBrains Mono (monospace font for sequence data, formulas, and metric readouts).

### 3D Rendering Pipeline
Combines lightweight programmatic HTML5 Canvas 2D/3D math loops for 60 FPS hero animations with Three.js (`THREE.WebGLRenderer`, `THREE.PerspectiveCamera`, `THREE.Scene`) for atomic structure rendering.

---

## Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript (Strict Mode)
- **3D Graphics Engine**: Three.js (`three` ^0.170.0) + HTML5 Canvas 2D/3D Context
- **Build Tooling**: Vite 5
- **Styling**: Tailwind CSS v3 + Custom PostCSS Configuration
- **Animation Framework**: Framer Motion
- **Icon System**: Lucide React

---

## Setup and Local Execution Instructions

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm (v9.0.0 or higher)

### Local Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/aura-genomics.git
   cd aura-genomics
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

4. **Type Check**:
   ```bash
   npx tsc --noEmit
   ```

5. **Create a Production Build**:
   ```bash
   npm run build
   ```

6. **Preview Production Build**:
   ```bash
   npm run preview
   ```

---

## License

Distributed under the MIT License.
