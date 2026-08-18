import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw, Box, Eye, Layers, ShieldCheck, Sparkles } from 'lucide-react';

export interface MoleculePreset {
  id: string;
  name: string;
  formula: string;
  mw: string;
  atoms: Array<{ name: string; type: 'C' | 'N' | 'O' | 'H' | 'P'; pos: [number, number, number] }>;
  bonds: Array<[number, number]>;
}

export const MOLECULE_PRESETS: MoleculePreset[] = [
  {
    id: 'cas9-core',
    name: 'CRISPR-Cas9 Endonuclease',
    formula: 'C782H1234N210O245S12',
    mw: '158.4 kDa',
    atoms: [
      { name: 'C1', type: 'C', pos: [0, 0, 0] },
      { name: 'N1', type: 'N', pos: [1.4, 0.8, 0] },
      { name: 'O1', type: 'O', pos: [-1.4, 0.8, 0.5] },
      { name: 'P1', type: 'P', pos: [0, -1.6, -0.5] },
      { name: 'C2', type: 'C', pos: [2.5, -0.2, 0.8] },
      { name: 'C3', type: 'C', pos: [-2.4, -0.4, -0.8] },
      { name: 'N2', type: 'N', pos: [3.2, 0.9, 1.2] },
      { name: 'O2', type: 'O', pos: [-3.1, -1.2, 0.3] },
      { name: 'H1', type: 'H', pos: [0.8, 1.8, 0.2] },
      { name: 'H2', type: 'H', pos: [-0.9, 1.7, 0.8] },
      { name: 'C4', type: 'C', pos: [1.8, -2.2, -1.2] },
      { name: 'N3', type: 'N', pos: [-1.8, -2.4, 1.0] },
      { name: 'P2', type: 'P', pos: [3.8, -1.5, 0.2] },
      { name: 'O3', type: 'O', pos: [-3.8, 1.2, -1.0] },
    ],
    bonds: [
      [0, 1], [0, 2], [0, 3], [1, 4], [2, 5],
      [4, 6], [5, 7], [1, 8], [2, 9], [3, 10],
      [3, 11], [4, 12], [5, 13], [10, 12], [11, 13]
    ],
  },
  {
    id: 'trna-synth',
    name: 'Synthetic tRNA Synthetase',
    formula: 'C640H980N180O200',
    mw: '92.1 kDa',
    atoms: [
      { name: 'C1', type: 'C', pos: [0, 1.2, 0] },
      { name: 'C2', type: 'C', pos: [1.2, -0.8, 0.8] },
      { name: 'N1', type: 'N', pos: [-1.2, -0.8, -0.8] },
      { name: 'O1', type: 'O', pos: [0, 2.6, 0.4] },
      { name: 'P1', type: 'P', pos: [2.2, 0.5, -1.2] },
      { name: 'P2', type: 'P', pos: [-2.2, 0.5, 1.2] },
      { name: 'C3', type: 'C', pos: [3.0, -1.2, -0.4] },
      { name: 'N2', type: 'N', pos: [-3.0, -1.2, 0.4] },
      { name: 'H1', type: 'H', pos: [1.9, -1.6, 1.4] },
      { name: 'H2', type: 'H', pos: [-1.9, -1.6, -1.4] },
    ],
    bonds: [
      [0, 1], [0, 2], [0, 3], [1, 4], [2, 5],
      [4, 6], [5, 7], [1, 8], [2, 9]
    ],
  },
];

const CPK_COLORS = {
  C: { color: 0x334155, glow: 0x64748b, name: 'Carbon' },
  N: { color: 0x3b82f6, glow: 0x60a5fa, name: 'Nitrogen' },
  O: { color: 0xef4444, glow: 0xf87171, name: 'Oxygen' },
  H: { color: 0xf8fafc, glow: 0xffffff, name: 'Hydrogen' },
  P: { color: 0xf59e0b, glow: 0xfbbf24, name: 'Phosphorus' },
};

interface MoleculeViewer3DProps {
  className?: string;
}

export const MoleculeViewer3D: React.FC<MoleculeViewer3DProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<MoleculePreset>(MOLECULE_PRESETS[0]);
  const [renderStyle, setRenderStyle] = useState<'ball-and-stick' | 'spacefill' | 'ribbon'>('ball-and-stick');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    moleculeGroup: THREE.Group;
    ribbonMesh?: THREE.Mesh;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 240;

    // 1. Setup Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050811, 0.04);

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 11);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x00f2fe, 1.8);
    dirLight1.position.set(10, 10, 10);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xa855f7, 1.2);
    dirLight2.position.set(-10, -10, -10);
    scene.add(dirLight2);

    // 5. Molecule Group
    const moleculeGroup = new THREE.Group();
    scene.add(moleculeGroup);

    const isSpacefill = renderStyle === 'spacefill';
    const isRibbon = renderStyle === 'ribbon';

    const atomScale = isSpacefill ? 0.9 : 0.42;

    // Render Atoms
    selectedPreset.atoms.forEach((atom) => {
      const cpk = CPK_COLORS[atom.type];
      const geo = new THREE.SphereGeometry(atomScale, 32, 32);
      const mat = new THREE.MeshStandardMaterial({
        color: cpk.color,
        metalness: 0.5,
        roughness: 0.2,
        emissive: cpk.glow,
        emissiveIntensity: 0.25,
        wireframe: isRibbon,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...atom.pos);
      mesh.userData = { name: `${cpk.name} (${atom.name})` };
      moleculeGroup.add(mesh);
    });

    // Render Bonds (if not spacefill)
    if (!isSpacefill) {
      selectedPreset.bonds.forEach(([i, j]) => {
        const atomA = selectedPreset.atoms[i];
        const atomB = selectedPreset.atoms[j];
        if (!atomA || !atomB) return;

        const posA = new THREE.Vector3(...atomA.pos);
        const posB = new THREE.Vector3(...atomB.pos);
        const distance = posA.distanceTo(posB);

        const bondGeo = new THREE.CylinderGeometry(0.1, 0.1, distance, 16);
        const bondMat = new THREE.MeshStandardMaterial({
          color: 0x94a3b8,
          metalness: 0.7,
          roughness: 0.3,
          wireframe: isRibbon,
        });

        const bondMesh = new THREE.Mesh(bondGeo, bondMat);
        const midPoint = new THREE.Vector3().addVectors(posA, posB).multiplyScalar(0.5);
        bondMesh.position.copy(midPoint);

        const orientation = new THREE.Matrix4();
        orientation.lookAt(posA, posB, new THREE.Vector3(0, 1, 0));
        bondMesh.quaternion.setFromRotationMatrix(orientation);
        bondMesh.rotation.x += Math.PI / 2;

        moleculeGroup.add(bondMesh);
      });
    }

    sceneRef.current = { scene, camera, renderer, moleculeGroup };

    // Mouse Drag Rotation
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      moleculeGroup.rotation.y += deltaX * 0.01;
      moleculeGroup.rotation.x += deltaY * 0.01;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Animation Loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      if (autoRotate && !isDragging) {
        moleculeGroup.rotation.y += 0.008;
        moleculeGroup.rotation.x += 0.003;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      renderer.dispose();
    };
  }, [selectedPreset, renderStyle, autoRotate]);

  return (
    <div className={`relative flex flex-col justify-between h-full bg-slate-950/90 rounded-2xl border border-white/20 p-3 sm:p-4 overflow-hidden ${className}`}>
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/10 z-10 shrink-0">
        <div>
          <h4 className="text-xs sm:text-sm font-display font-bold text-white flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
            <span>{selectedPreset.name}</span>
          </h4>
          <p className="text-[10px] sm:text-[11px] font-mono text-slate-400 mt-0.5">
            Formula: <span className="text-cyan-300 font-semibold">{selectedPreset.formula}</span> | MW: <span className="text-emerald-300">{selectedPreset.mw}</span>
          </p>
        </div>

        {/* Preset Selector */}
        <div className="flex items-center gap-1.5">
          {MOLECULE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => setSelectedPreset(preset)}
              className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg text-[10px] sm:text-[11px] font-mono transition-all ${
                selectedPreset.id === preset.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 font-bold'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {preset.id === 'cas9-core' ? 'Cas9 Endonuclease' : 'tRNA Synthetase'}
            </button>
          ))}
        </div>
      </div>

      {/* 3D WebGL Canvas Viewport */}
      <div className="relative flex-1 min-h-[200px] sm:min-h-[220px] w-full my-2 rounded-xl overflow-hidden cursor-grab active:cursor-grabbing bg-slate-950/60">
        <div ref={containerRef} className="w-full h-full" />

        {/* Render Style Overlay Toolbar */}
        <div className="absolute bottom-2 left-2 flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-900/95 border border-white/20 backdrop-blur-md z-10 shadow-lg">
          <button
            onClick={() => setRenderStyle('ball-and-stick')}
            className={`px-2 py-0.5 rounded-lg text-[9px] sm:text-[10px] font-mono flex items-center gap-1 transition-all ${
              renderStyle === 'ball-and-stick' ? 'bg-cyan-400 text-black font-bold' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Box className="w-3 h-3 shrink-0" />
            <span>Ball & Stick</span>
          </button>

          <button
            onClick={() => setRenderStyle('spacefill')}
            className={`px-2 py-0.5 rounded-lg text-[9px] sm:text-[10px] font-mono flex items-center gap-1 transition-all ${
              renderStyle === 'spacefill' ? 'bg-cyan-400 text-black font-bold' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Eye className="w-3 h-3 shrink-0" />
            <span>Spacefill</span>
          </button>

          <button
            onClick={() => setRenderStyle('ribbon')}
            className={`px-2 py-0.5 rounded-lg text-[9px] sm:text-[10px] font-mono flex items-center gap-1 transition-all ${
              renderStyle === 'ribbon' ? 'bg-cyan-400 text-black font-bold' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Layers className="w-3 h-3 shrink-0" />
            <span>Ribbon</span>
          </button>
        </div>

        {/* Auto Rotate Toggle Button */}
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`absolute bottom-2 right-2 p-1.5 rounded-xl border backdrop-blur-md transition-all z-10 ${
            autoRotate ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40' : 'bg-slate-900/95 text-slate-400 border-white/20'
          }`}
          title="Toggle Auto 3D Spin"
        >
          <RotateCcw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Responsive Atom Legend & Stats Footer Pill Bar (Multi-row wrapping on Mobile) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 px-3 py-2 rounded-xl bg-slate-900/90 border border-white/10 text-[10px] sm:text-[11px] font-mono text-slate-200 z-10 shrink-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 w-full sm:w-auto">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-slate-500 shrink-0" />
            <span>Carbon</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
            <span>Nitrogen</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
            <span>Oxygen</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
            <span>Phosphorus</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-emerald-400 font-bold text-[9px] sm:text-[10px] shrink-0 pt-0.5 sm:pt-0">
          <ShieldCheck className="w-3 h-3 shrink-0" />
          <span>Sub-Angstrom Resolution</span>
        </div>
      </div>
    </div>
  );
};
