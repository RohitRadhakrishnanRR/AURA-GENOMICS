# Aura Genomics — Step-by-Step Project Study Guide

Welcome to the **Aura Genomics** developer study guide. This document provides a recommended step-by-step reading roadmap to master the entire codebase from scratch for your interview.

---

## Recommended Step-by-Step Codebase Reading Order

Follow this sequence to understand how the project flows from entry point to advanced 3D WebGL rendering:

```mermaid
graph TD
    A["1. main.tsx & App.tsx (App Entry & Structure)"] --> B["2. Hero.tsx & DnaCanvas.tsx (Three.js 3D Helix)"]
    B --> C["3. DnaSandboxModal.tsx (State Isolation & Controls)"]
    C --> D["4. MoleculeViewer3D.tsx (CPK Atom Renderer)"]
    D --> E["5. DomainModel3D.tsx & RadialResearchMatrix.tsx (Domain Models)"]
    E --> F["6. Pipeline.tsx & Capabilities.tsx (Telemetry HUDs & Modals)"]
    F --> G["7. Statistics.tsx & Research.tsx (Metrics & Publications)"]
```

---

## File-by-File Breakdown & Learning Objectives

### 1. Application Entry Point
- **Files**:
  - [`src/main.tsx`](file:///d:/Rohit/WORK/CapitovaVentures/TASK/src/main.tsx)
  - [`src/App.tsx`](file:///d:/Rohit/WORK/CapitovaVentures/TASK/src/App.tsx)
- **What to Learn**:
  - `main.tsx` mounts the React application to the `#root` DOM element using React 18 `createRoot`.
  - `App.tsx` acts as the root layout shell, managing `sandboxOpen` modal state and passing global `dnaConfig` down to components.

---

### 2. 3D WebGL Double Helix Engine
- **Files**:
  - [`src/components/Hero.tsx`](file:///d:/Rohit/WORK/CapitovaVentures/TASK/src/components/Hero.tsx)
  - [`src/components/DnaCanvas.tsx`](file:///d:/Rohit/WORK/CapitovaVentures/TASK/src/components/DnaCanvas.tsx)
- **What to Learn**:
  - **Single-Mount Lifecycle**: `DnaCanvas.tsx` initializes Three.js (`WebGLRenderer`, `PerspectiveCamera`, `Scene`, `DirectionalLight`, `PointLight`) ONCE in `useEffect([], [])` to avoid destroying/re-creating WebGL contexts during React re-renders.
  - **Object Pooling**: Pre-allocates a max pool of 80 base-pair 3D sphere and cylinder meshes (`THREE.SphereGeometry`, `THREE.CylinderGeometry`) and toggles visibility/scales dynamically instead of instantiating new geometries per frame.
  - **60 FPS Lerp Physics**: Uses exponential dampening (`currentTwist += (targetTwist - currentTwist) * 0.28`) in `requestAnimationFrame` for fluid motion during slider adjustments.

---

### 3. Conformation Studio & State Isolation
- **File**:
  - [`src/components/DnaSandboxModal.tsx`](file:///d:/Rohit/WORK/CapitovaVentures/TASK/src/components/DnaSandboxModal.tsx)
- **What to Learn**:
  - **React State Isolation**: Range sliders update local state (`localConfig`) inside the modal first, preventing expensive root `App.tsx` tree re-renders during mouse drags.
  - **3D Render Modes**: Switches between **Volumetric PBR** (solid), **Surface Hologram** (wireframe cage), and **Atomic Array** (point cloud).

---

### 4. 3D Molecular Structure Inspector
- **File**:
  - [`src/components/MoleculeViewer3D.tsx`](file:///d:/Rohit/WORK/CapitovaVentures/TASK/src/components/MoleculeViewer3D.tsx)
- **What to Learn**:
  - **CPK Color System**: Renders 3D atomic structures (Carbon, Nitrogen, Oxygen, Hydrogen, Phosphorus) using CPK color standards.
  - **Structure Representations**: Toggles between **Ball & Stick**, **Spacefill**, and **Ribbon Wireframe Mesh**.

---

### 5. Domain 3D Graphics & Research Matrix
- **Files**:
  - [`src/components/DomainModel3D.tsx`](file:///d:/Rohit/WORK/CapitovaVentures/TASK/src/components/DomainModel3D.tsx)
  - [`src/components/RadialResearchMatrix.tsx`](file:///d:/Rohit/WORK/CapitovaVentures/TASK/src/components/RadialResearchMatrix.tsx)
- **What to Learn**:
  - `DomainModel3D.tsx` generates procedural 3D models for each research domain (Agrigenomics, Microbiology, CAR-T Receptor, Polygenic Risk Network, Chromatin Loop).
  - `RadialResearchMatrix.tsx` renders a modern interactive domain selection dashboard.

---

### 6. Pipeline, Capabilities, Statistics & Research
- **Files**:
  - [`src/components/Pipeline.tsx`](file:///d:/Rohit/WORK/CapitovaVentures/TASK/src/components/Pipeline.tsx)
  - [`src/components/Capabilities.tsx`](file:///d:/Rohit/WORK/CapitovaVentures/TASK/src/components/Capabilities.tsx)
  - [`src/components/Statistics.tsx`](file:///d:/Rohit/WORK/CapitovaVentures/TASK/src/components/Statistics.tsx)
  - [`src/components/Research.tsx`](file:///d:/Rohit/WORK/CapitovaVentures/TASK/src/components/Research.tsx)
- **What to Learn**:
  - Framer Motion step transitions (`AnimatePresence mode="wait"`).
  - Section anchor navigation IDs (`id="innovation"`, `id="pipeline"`, `id="capabilities"`, `id="impact"`, `id="research"`).
  - Web Clipboard API (`navigator.clipboard.writeText`) for one-click DOI citation copying.

---

## Interview Cheatsheet: Key Technical Talking Points

| Question | Recommended Answer |
| :--- | :--- |
| **How is 3D performance optimized in React?** | We instantiated the Three.js `WebGLRenderer` once inside a single-mount `useEffect([], [])` hook and updated object properties via `configRef.current` inside the 60 FPS `requestAnimationFrame` loop. |
| **How did you prevent lag during slider dragging?** | Isolated slider state inside `DnaSandboxModal` so slider inputs update `DnaCanvas` locally without triggering full React root `App` component tree re-renders. |
| **Why procedural Three.js primitives over external 3D files?** | Procedural 3D math (`SphereGeometry`, `CylinderGeometry`, `IcosahedronGeometry`) results in **zero network download latency**, instant page load, and lightweight bundle size. |
| **What is the color system & visual identity?** | Deep onyx navy base (`#030712`, `#0b0f19`) with royal azure blue (`#0284c7`, `#38bdf8`), bioluminescent emerald green (`#10b981`), and glassmorphism paneling (`backdrop-blur-xl`, `border-white/10`). |

---

## Commands for Testing & Verification

```bash
# Start local development server
npm run dev

# Run TypeScript type check (0 errors)
npx tsc --noEmit

# Test production build bundle
npm run build

# Preview production build locally
npm run preview
```
