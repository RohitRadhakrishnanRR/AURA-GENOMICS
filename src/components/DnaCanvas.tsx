import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface DnaConfig {
  helixTwist: number;
  particleDensity: number;
  energyLevel: number;
  colorTheme: 'cyan' | 'emerald' | 'violet' | 'amber';
  interactiveMouse: boolean;
  renderMode?: 'solid' | 'wireframe' | 'glow' | 'points';
  metalness?: number;
  roughness?: number;
}

interface DnaCanvasProps {
  config?: Partial<DnaConfig>;
  className?: string;
}

const COLOR_PALETTES = {
  cyan: { primary: 0x00f2fe, secondary: 0x0284c7, glow: 0x38bdf8, backbone: 0x7dd3fc },
  emerald: { primary: 0x10b981, secondary: 0x059669, glow: 0x34d399, backbone: 0xa7f3d0 },
  violet: { primary: 0xf472b6, secondary: 0xa855f7, glow: 0xc084fc, backbone: 0xfbcfe8 },
  amber: { primary: 0xfbbf24, secondary: 0xf59e0b, glow: 0xfcd34d, backbone: 0xfef08a },
};

const MAX_BASE_PAIRS = 80;

export const DnaCanvas: React.FC<DnaCanvasProps> = ({ config = {}, className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const mergedConfig: DnaConfig = {
    helixTwist: config.helixTwist ?? 1.2,
    particleDensity: config.particleDensity ?? 45,
    energyLevel: config.energyLevel ?? 2.5,
    colorTheme: config.colorTheme ?? 'cyan',
    interactiveMouse: config.interactiveMouse ?? true,
    renderMode: config.renderMode ?? 'solid',
    metalness: config.metalness ?? 0.6,
    roughness: config.roughness ?? 0.2,
  };

  const configRef = useRef<DnaConfig>(mergedConfig);
  configRef.current = mergedConfig;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    // 1. Scene & Camera
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 24);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    // 3. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight.position.set(10, 15, 10);
    scene.add(dirLight);

    const palette = COLOR_PALETTES[mergedConfig.colorTheme];

    const pointLight1 = new THREE.PointLight(palette.primary, 4.5, 35);
    pointLight1.position.set(-6, 0, 8);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(palette.glow, 3.5, 35);
    pointLight2.position.set(6, 6, -8);
    scene.add(pointLight2);

    // 4. DNA Mesh Group & Objects Pool
    const dnaGroup = new THREE.Group();
    scene.add(dnaGroup);

    // Icosahedron for distinct wireframe structure
    const sphereGeo = new THREE.IcosahedronGeometry(0.38, 2);
    const connectorGeo = new THREE.CylinderGeometry(0.09, 0.09, 1, 12);
    const strandGeo = new THREE.IcosahedronGeometry(0.24, 1);
    geometriesToDispose.push(sphereGeo, connectorGeo, strandGeo);

    const matA = new THREE.MeshStandardMaterial({
      color: palette.primary,
      metalness: mergedConfig.metalness,
      roughness: 0.15,
      emissive: palette.primary,
      emissiveIntensity: 0.65,
    });

    const matB = new THREE.MeshStandardMaterial({
      color: palette.secondary,
      metalness: mergedConfig.metalness,
      roughness: 0.15,
      emissive: palette.secondary,
      emissiveIntensity: 0.65,
    });

    const matRung = new THREE.MeshStandardMaterial({
      color: palette.glow,
      metalness: 0.3,
      roughness: 0.2,
      emissive: palette.glow,
      emissiveIntensity: 0.75,
    });

    const matBackbone = new THREE.MeshStandardMaterial({
      color: palette.backbone,
      metalness: 0.8,
      roughness: 0.1,
      emissive: palette.backbone,
      emissiveIntensity: 0.55,
    });

    materialsToDispose.push(matA, matB, matRung, matBackbone);

    const pairNodes: Array<{
      s1: THREE.Mesh;
      s2: THREE.Mesh;
      connector: THREE.Mesh;
      b1: THREE.Mesh;
      b2: THREE.Mesh;
    }> = [];

    for (let i = 0; i < MAX_BASE_PAIRS; i++) {
      const s1 = new THREE.Mesh(sphereGeo, i % 2 === 0 ? matA : matB);
      const s2 = new THREE.Mesh(sphereGeo, i % 2 === 0 ? matB : matA);
      const connector = new THREE.Mesh(connectorGeo, matRung);
      const b1 = new THREE.Mesh(strandGeo, matBackbone);
      const b2 = new THREE.Mesh(strandGeo, matBackbone);

      dnaGroup.add(s1, s2, connector, b1, b2);
      pairNodes.push({ s1, s2, connector, b1, b2 });
    }

    // 5. Atomic Array (Point Cloud) Geometry Pool
    const atomicPointCount = MAX_BASE_PAIRS * 4;
    const atomicPositions = new Float32Array(atomicPointCount * 3);
    const atomicGeo = new THREE.BufferGeometry();
    atomicGeo.setAttribute('position', new THREE.BufferAttribute(atomicPositions, 3));
    geometriesToDispose.push(atomicGeo);

    const atomicMat = new THREE.PointsMaterial({
      color: palette.primary,
      size: 0.6,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
    });
    materialsToDispose.push(atomicMat);

    const atomicPointSystem = new THREE.Points(atomicGeo, atomicMat);
    dnaGroup.add(atomicPointSystem);

    // 6. Ambient Particle Atmosphere Cloud
    const particleCount = 350;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let p = 0; p < particleCount; p++) {
      const pAngle = Math.random() * Math.PI * 2;
      const pRad = 3.2 * (0.8 + Math.random() * 1.8);
      particlePositions[p * 3] = Math.cos(pAngle) * pRad;
      particlePositions[p * 3 + 1] = (Math.random() - 0.5) * 26;
      particlePositions[p * 3 + 2] = Math.sin(pAngle) * pRad;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    geometriesToDispose.push(particleGeo);

    const particleMat = new THREE.PointsMaterial({
      color: palette.primary,
      size: 0.28,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    materialsToDispose.push(particleMat);

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    dnaGroup.add(particleSystem);

    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!configRef.current.interactiveMouse) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      targetRotationY = (x / rect.width) * 0.8;
      targetRotationX = (y / rect.height) * 0.5;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    let lastRenderMode = mergedConfig.renderMode;

    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      const curConfig = configRef.current;
      const palette = COLOR_PALETTES[curConfig.colorTheme];

      const isWireframe = curConfig.renderMode === 'wireframe';
      const isPointsMode = curConfig.renderMode === 'points';

      // Force Material Compilation & Wireframe Switching when renderMode toggles
      if (lastRenderMode !== curConfig.renderMode) {
        lastRenderMode = curConfig.renderMode;
        matA.wireframe = isWireframe;
        matB.wireframe = isWireframe;
        matRung.wireframe = isWireframe;
        matBackbone.wireframe = isWireframe;

        matA.needsUpdate = true;
        matB.needsUpdate = true;
        matRung.needsUpdate = true;
        matBackbone.needsUpdate = true;
      }

      // Update Metalness and Materials directly in real time
      const targetMetalness = curConfig.metalness ?? 0.6;
      matA.metalness = targetMetalness;
      matB.metalness = targetMetalness;

      matA.color.setHex(isWireframe ? 0x00ffff : palette.primary);
      matA.emissive.setHex(isWireframe ? 0x00ffff : palette.primary);
      matA.emissiveIntensity = isWireframe ? 1.8 : 0.65;

      matB.color.setHex(isWireframe ? 0x00f2fe : palette.secondary);
      matB.emissive.setHex(isWireframe ? 0x00f2fe : palette.secondary);
      matB.emissiveIntensity = isWireframe ? 1.8 : 0.65;

      matRung.color.setHex(isWireframe ? 0x38bdf8 : palette.glow);
      matRung.emissive.setHex(isWireframe ? 0x38bdf8 : palette.glow);
      matRung.emissiveIntensity = isWireframe ? 2.0 : 0.75;

      matBackbone.color.setHex(isWireframe ? 0x7dd3fc : palette.backbone);
      matBackbone.emissive.setHex(isWireframe ? 0x7dd3fc : palette.backbone);
      matBackbone.emissiveIntensity = isWireframe ? 1.6 : 0.55;

      atomicMat.color.setHex(palette.primary);
      atomicPointSystem.visible = isPointsMode;

      particleMat.color.setHex(palette.primary);

      pointLight1.color.setHex(palette.primary);
      pointLight1.intensity = (3.5 + Math.sin(time * 3) * 1.0) * curConfig.energyLevel;

      pointLight2.color.setHex(palette.glow);
      pointLight2.intensity = 3.0 * curConfig.energyLevel;

      const activeCount = Math.min(MAX_BASE_PAIRS, Math.round(curConfig.particleDensity));
      const heightSpan = 22;
      const radius = 3.2;
      const twistStep = (curConfig.helixTwist * Math.PI * 2) / activeCount;

      const atomicPosArr = atomicGeo.attributes.position.array as Float32Array;

      pairNodes.forEach((node, i) => {
        if (i < activeCount) {
          const progress = i / activeCount;
          const y = (progress - 0.5) * heightSpan;
          const angle = i * twistStep;

          const x1 = Math.cos(angle) * radius;
          const z1 = Math.sin(angle) * radius;
          const x2 = Math.cos(angle + Math.PI) * radius;
          const z2 = Math.sin(angle + Math.PI) * radius;

          if (!isPointsMode) {
            node.s1.visible = true;
            node.s2.visible = true;
            node.connector.visible = true;
            node.b1.visible = true;
            node.b2.visible = true;

            node.s1.position.set(x1, y, z1);
            node.s2.position.set(x2, y, z2);

            const distance = Math.sqrt((x2 - x1) ** 2 + (z2 - z1) ** 2);
            node.connector.position.set((x1 + x2) / 2, y, (z1 + z2) / 2);
            node.connector.scale.set(1, distance, 1);
            node.connector.rotation.z = Math.PI / 2;
            node.connector.rotation.y = -angle;

            node.b1.position.set(x1 * 1.15, y, z1 * 1.15);
            node.b2.position.set(x2 * 1.15, y, z2 * 1.15);
          } else {
            node.s1.visible = false;
            node.s2.visible = false;
            node.connector.visible = false;
            node.b1.visible = false;
            node.b2.visible = false;

            atomicPosArr[i * 12] = x1;
            atomicPosArr[i * 12 + 1] = y;
            atomicPosArr[i * 12 + 2] = z1;

            atomicPosArr[i * 12 + 3] = x2;
            atomicPosArr[i * 12 + 4] = y;
            atomicPosArr[i * 12 + 5] = z2;

            atomicPosArr[i * 12 + 6] = x1 * 1.15;
            atomicPosArr[i * 12 + 7] = y;
            atomicPosArr[i * 12 + 8] = z1 * 1.15;

            atomicPosArr[i * 12 + 9] = x2 * 1.15;
            atomicPosArr[i * 12 + 10] = y;
            atomicPosArr[i * 12 + 11] = z2 * 1.15;
          }
        } else {
          node.s1.visible = false;
          node.s2.visible = false;
          node.connector.visible = false;
          node.b1.visible = false;
          node.b2.visible = false;
        }
      });

      if (isPointsMode) {
        atomicGeo.attributes.position.needsUpdate = true;
      }

      // Rotations
      dnaGroup.rotation.y += delta * 0.45 * curConfig.energyLevel;

      if (curConfig.interactiveMouse) {
        dnaGroup.rotation.x += (targetRotationX - dnaGroup.rotation.x) * 0.05;
        dnaGroup.rotation.z += (targetRotationY - dnaGroup.rotation.z) * 0.05;
      }

      dnaGroup.position.y = Math.sin(time * 1.5) * 0.3;

      const positions = particleGeo.attributes.position.array as Float32Array;
      for (let p = 0; p < particleCount; p++) {
        positions[p * 3 + 1] += Math.sin(time + p) * 0.005;
      }
      particleGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
    </div>
  );
};
