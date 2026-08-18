import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Sparkles, ShieldCheck, Activity } from 'lucide-react';

interface DomainModel3DProps {
  domainId: number;
  className?: string;
}

const DOMAIN_CONFIGS: Record<number, { title: string; color: number; glowColor: number; type: string }> = {
  1: { title: 'Chloroplast Genome Locus', color: 0x10b981, glowColor: 0x34d399, type: 'lattice' },
  2: { title: 'Synthetic Microbiome Consortia', color: 0x06b6d4, glowColor: 0x67e8f9, type: 'capsule' },
  3: { title: 'CAR-T Neo-Antigen Receptor', color: 0x8b5cf6, glowColor: 0xc084fc, type: 'docking' },
  4: { title: 'Polygenic Risk Network', color: 0x6366f1, glowColor: 0x818cf8, type: 'neural' },
  5: { title: 'Single-Cell Chromatin Envelope', color: 0xec4899, glowColor: 0xf472b6, type: 'chromatin' },
};

export const DomainModel3D: React.FC<DomainModel3DProps> = ({ domainId, className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const info = DOMAIN_CONFIGS[domainId] || DOMAIN_CONFIGS[3];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 200;

    // 1. Scene & Camera
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 10);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // 3. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(info.color, 4.0, 30);
    pointLight.position.set(5, 5, 8);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(info.glowColor, 3.0, 30);
    pointLight2.position.set(-5, -5, -8);
    scene.add(pointLight2);

    // 4. Build 3D Domain Graphic Object
    const domainGroup = new THREE.Group();
    scene.add(domainGroup);

    const mainMat = new THREE.MeshStandardMaterial({
      color: info.color,
      metalness: 0.6,
      roughness: 0.15,
      emissive: info.glowColor,
      emissiveIntensity: 0.45,
    });

    const glowMat = new THREE.MeshStandardMaterial({
      color: info.glowColor,
      metalness: 0.3,
      roughness: 0.3,
      emissive: info.glowColor,
      emissiveIntensity: 0.7,
      wireframe: true,
    });

    if (domainId === 1) {
      const coreGeo = new THREE.IcosahedronGeometry(2.0, 2);
      const coreMesh = new THREE.Mesh(coreGeo, glowMat);
      domainGroup.add(coreMesh);

      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const nodeGeo = new THREE.SphereGeometry(0.35, 16, 16);
        const nodeMesh = new THREE.Mesh(nodeGeo, mainMat);
        nodeMesh.position.set(Math.cos(angle) * 3.5, Math.sin(angle) * 3.5, (i % 3 - 1) * 1.2);
        domainGroup.add(nodeMesh);
      }
    } else if (domainId === 2) {
      const capsuleGeo = new THREE.CapsuleGeometry(1.4, 2.8, 16, 32);
      const capsuleMesh = new THREE.Mesh(capsuleGeo, mainMat);
      capsuleMesh.rotation.z = Math.PI / 4;
      domainGroup.add(capsuleMesh);

      const wireMesh = new THREE.Mesh(capsuleGeo, glowMat);
      wireMesh.rotation.z = Math.PI / 4;
      wireMesh.scale.set(1.15, 1.15, 1.15);
      domainGroup.add(wireMesh);
    } else if (domainId === 3) {
      const receptorGeo = new THREE.TorusKnotGeometry(1.6, 0.4, 100, 16);
      const receptorMesh = new THREE.Mesh(receptorGeo, mainMat);
      domainGroup.add(receptorMesh);

      const spikeGeo = new THREE.ConeGeometry(0.3, 1.2, 16);
      for (let s = 0; s < 6; s++) {
        const spike = new THREE.Mesh(spikeGeo, glowMat);
        spike.position.set(Math.cos(s) * 2.8, Math.sin(s) * 2.8, 0);
        spike.rotation.z = s;
        domainGroup.add(spike);
      }
    } else if (domainId === 4) {
      const icoGeo = new THREE.DodecahedronGeometry(2.4, 1);
      const icoMesh = new THREE.Mesh(icoGeo, glowMat);
      domainGroup.add(icoMesh);

      const sphereGeo = new THREE.SphereGeometry(0.3, 16, 16);
      const positions = icoGeo.attributes.position.array;
      for (let p = 0; p < positions.length; p += 9) {
        const node = new THREE.Mesh(sphereGeo, mainMat);
        node.position.set(positions[p], positions[p + 1], positions[p + 2]);
        domainGroup.add(node);
      }
    } else {
      const curve = new THREE.TorusGeometry(2.2, 0.5, 24, 100);
      const torusMesh = new THREE.Mesh(curve, mainMat);
      domainGroup.add(torusMesh);

      const wireTorus = new THREE.Mesh(curve, glowMat);
      wireTorus.scale.set(1.2, 1.2, 1.2);
      domainGroup.add(wireTorus);
    }

    // Particle Cloud Background
    const particleCount = 150;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let p = 0; p < particleCount; p++) {
      particlePositions[p * 3] = (Math.random() - 0.5) * 12;
      particlePositions[p * 3 + 1] = (Math.random() - 0.5) * 12;
      particlePositions[p * 3 + 2] = (Math.random() - 0.5) * 12;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: info.glowColor,
      size: 0.15,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(pGeo, pMat);
    domainGroup.add(particleSystem);

    let animationId: number;
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      domainGroup.rotation.y += dx * 0.01;
      domainGroup.rotation.x += dy * 0.01;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (!isDragging) {
        domainGroup.rotation.y += 0.008;
        domainGroup.rotation.x += 0.003;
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
      mainMat.dispose();
      glowMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
    };
  }, [domainId, info]);

  return (
    <div className={`relative h-44 rounded-2xl overflow-hidden border border-white/20 bg-slate-950 flex flex-col justify-between p-3 ${className}`}>
      {/* 3D WebGL Canvas */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-0" />

      {/* Header Overlay */}
      <div className="relative z-10 flex items-center justify-between pointer-events-none">
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-900/90 text-sky-300 border border-white/10 flex items-center gap-1.5 backdrop-blur-md">
          <Sparkles className="w-3 h-3 text-sky-400" />
          MOLECULAR CONFORMATION
        </span>
        <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 bg-slate-900/90 px-2 py-0.5 rounded-md border border-white/10">
          <ShieldCheck className="w-3 h-3" /> SUB-ANGSTROM
        </span>
      </div>

      {/* Footer Overlay */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-200 pointer-events-none">
        <h4 className="font-display font-bold text-white text-sm drop-shadow-md">
          {info.title}
        </h4>
        <span className="text-[10px] text-slate-400 flex items-center gap-1 bg-slate-900/80 px-2 py-0.5 rounded">
          <Activity className="w-3 h-3 text-sky-300 animate-pulse" /> LIVE STRUCTURE
        </span>
      </div>
    </div>
  );
};
