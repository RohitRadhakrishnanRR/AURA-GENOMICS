# Aura Genomics — Synthetic Biology & Molecular Intelligence Platform

A high-performance, Three.js WebGL-powered biotechnology landing page and molecular simulation suite built with React 18, TypeScript, Three.js, Tailwind CSS, Framer Motion, and Vite.

---

## Overview and Platform Capabilities

Aura Genomics is an enterprise computational biology platform engineered for in-silico genomic sequencing, CRISPR guide editing, and de-novo protein structure synthesis. The application features interactive 3D WebGL rendering, real-time molecular conformation controls, and scientific telemetry dashboards.

### Core Interactive Features:

1. **Three.js WebGL 3D DNA Helix Engine**:
   - Real-time 3D rendered B-DNA double-helix structure with PBR metallic shading and emissive bioluminescence.
   - Nucleotide base-pair color palettes (Bioluminescent Cyan/Azure, Emerald/Teal, Violet/Fuchsia, Solar Amber).
   - Mouse-driven 3D tilt and smooth rotational dampening.

2. **Genomic Conformation Studio**:
   - Interactive control studio allowing real-time adjustment of Helical Pitch Ratio, Base Pair Density, Energetic Field Pulse, and Bioluminescent Spectrum.
   - **Multiple 3D Representation Modes**:
     - **Volumetric PBR**: Solid 3D nucleotide spheres and volumetric cylinder rungs.
     - **Surface Hologram**: High-contrast glowing neon cyan wireframe grid.
     - **Atomic Array**: 3D atomic point-cloud representation.

3. **Interactive 3D Molecule & Protein Structure Inspector**:
   - Reusable Three.js 3D Molecular Viewer supporting **Ball & Stick**, **Spacefill**, and **Ribbon Wireframe Mesh** modes.
   - Preset molecular structures: **CRISPR-Cas9 Endonuclease** and **Synthetic tRNA Synthetase**.

4. **Radial Research Matrix**:
   - Modern domain selection matrix connecting computational core algorithms to **Agrigenomics**, **Microbiology**, **Immuno-Oncology**, **Complex Polygenic Diseases**, and **Single-Cell Transcriptomics** with live 3D domain model previews.

5. **In-Silico Molecular Pipeline**:
   - 4-stage genomic discovery pipeline stepper featuring interactive 3D molecular structure viewports and real-time telemetry HUDs.

6. **Enterprise Capabilities & Research Publications**:
   - Detailed specification inspector for petascale AI assembly, single-cell spatial transcriptomics, and de-novo protein design.
   - Peer-reviewed whitepaper repository with abstract modals, DOI links, and one-click citation copying.

---

## Architecture & Visual Identity

### Color System & Visual Identity
Designed with a deep enterprise biotech dark obsidian base (`#030712`, `#0b0f19`), deep royal azure blue (`#0284c7`, `#38bdf8`), bioluminescent emerald green (`#10b981`), and platinum slate typography (`#f8fafc`).

### Typography System
- **Headlines**: Outfit (clean geometric sans-serif for clarity).
- **Body & Controls**: Plus Jakarta Sans (high-legibility body font).
- **Scientific Data & Telemetry**: JetBrains Mono (monospace font for sequence data, formulas, and metric readouts).

### 3D WebGL Rendering
Built on Three.js (`THREE.WebGLRenderer`, `THREE.PerspectiveCamera`, `THREE.Scene`) with custom PBR standard materials, emissive lighting, point lights, and optimized requestAnimationFrame dampening loops.

---

## Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript (Strict Mode)
- **3D Graphics Engine**: Three.js (`three` ^0.170.0)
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
