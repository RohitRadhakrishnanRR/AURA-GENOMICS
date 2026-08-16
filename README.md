# Aura Genomics — Synthetic Biology & Molecular Intelligence Platform

A high-performance, animation-driven biotechnology landing page engineered with React, TypeScript, Tailwind CSS, Framer Motion, and custom HTML5 Canvas 3D particle rendering engines.

---

## Overview and Platform Capabilities

Aura Genomics is a computational biology platform designed for in-silico genomic sequencing, CRISPR target editing, and de-novo protein structure synthesis. The landing page demonstrates production-grade frontend architecture, responsive layout design, and real-time interactive scientific visualizations.

### Core Interactive Features:

1. **Interactive 3D DNA Canvas Engine**:
   - Real-time $Z$-sorted 3D depth calculations for double-helix base pairs and hydrogen bond rungs.
   - B-DNA conformation modeling with distinct major and minor groove structural geometry.
   - Interactive mouse rotation and tilt inertia.
   - Nucleotide base-pair color coding (Adenine-Thymine & Cytosine-Guanine).

2. **Real-Time DNA Control Sandbox Modal**:
   - Interactive modal interface allowing users to adjust Helix Twist, Particle Density, Energy Levels, and Bioluminescent Color Themes in real-time.

3. **3D Holographic Technology Module Showcase Deck**:
   - Interactive 3D depth card deck (01 to 05) showcasing tissue clearing, bio-distribution, single-cell multi-omics, spatial tissue architecture, and lipid nanoparticle (LNP) delivery with 3D rotation curves and next/prev navigation.

4. **Radial Scientific Domain Matrix**:
   - Interactive node diagram connecting core algorithms to Agrigenomics, Microbiology, Immuno-Oncology, Polygenic Risk Modeling, and Single-Cell Transcriptomics.

5. **In-Silico Molecular Pipeline Inspector**:
   - 4-stage genomic pipeline stepper with real-time telemetry HUD displaying target gene matrices, binding affinities, and docking speeds.

6. **Peer-Reviewed Scientific Literature Section**:
   - Whitepaper publication cards with modal dialogs for abstract reviews, DOI citations, and one-click citation copying.

---

## Design and Animation Approach

### Visual Identity and Atmospheric Architecture
The visual identity draws inspiration from cutting-edge biotechnology interfaces (such as DeepPiction and structural biology tools). The color system uses a dark obsidian base (`#060914`) paired with soft periwinkle ambient gradients (`#9AB6EB`), electric cyan (`#00F2FE`), and emerald green (`#10B981`) bioluminescent accents. Glassmorphism paneling with subtle borders (`border-white/20`) provides visual hierarchy without clutter.

### Typography System
- **Headlines**: Outfit (clean geometric sans-serif for strong mathematical clarity).
- **Body & Controls**: Plus Jakarta Sans (high-legibility body font for enterprise web applications).
- **Scientific Data & Telemetry**: JetBrains Mono (monospace font for sequence data, formulas, and metric readouts).

### 3D Canvas and Particle Physics Engine
The hero 3D DNA helix is built using a lightweight, custom HTML5 Canvas rendering loop rather than heavy external 3D model files. This approach guarantees 60 FPS performance, fast initial page load times, and offline execution capabilities. The engine calculates perspective projections, Z-sorting depth ordering, and High-DPI retina scaling dynamically.

### Micro-Interactions and Motion Design
Framer Motion is used for scroll-triggered section entries, tab transitions, and layout morphs. Interactive components utilize spring physics (`cubic-bezier(0.16, 1, 0.3, 1)`) for fluid feedback upon user interaction.

---

## Tech Stack

- **Frontend Library**: React 18
- **Language**: TypeScript (Strict Mode)
- **Build Tooling**: Vite 5
- **Styling**: Tailwind CSS v3 + Custom PostCSS Configuration
- **Animation Framework**: Framer Motion
- **Visual Engine**: HTML5 Canvas 2D/3D Rendering Pipeline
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

4. **Create a Production Build**:
   ```bash
   npm run build
   ```
   This command compiles TypeScript definitions and generates an optimized production bundle inside the `dist/` directory.

5. **Preview Production Build**:
   ```bash
   npm run preview
   ```

---

## License

Distributed under the MIT License.
