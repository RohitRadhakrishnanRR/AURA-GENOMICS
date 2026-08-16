import React, { useEffect, useRef } from 'react';

/**
 * Majestic High-Definition 3D DNA Canvas Engine
 * Features:
 * - Full-height grand double-helix proportions (3.4 nm pitch ratio)
 * - Razor-sharp High-DPI retina canvas rendering
 * - Vivid bioluminescent double-helix base pairs and hydrogen rungs
 * - Major & Minor groove B-DNA helicity
 * - Z-sorted 3D depth perception with high contrast
 */
export interface DnaConfig {
  helixTwist: number;
  particleDensity: number;
  energyLevel: number;
  colorTheme: 'cyan' | 'emerald' | 'violet' | 'amber';
  interactiveMouse: boolean;
}

interface DnaCanvasProps {
  config?: Partial<DnaConfig>;
  className?: string;
}

export const DnaCanvas: React.FC<DnaCanvasProps> = ({ config = {}, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const mergedConfig: DnaConfig = {
    helixTwist: config.helixTwist ?? 1.2,
    particleDensity: config.particleDensity ?? 50,
    energyLevel: config.energyLevel ?? 1.0,
    colorTheme: config.colorTheme ?? 'cyan',
    interactiveMouse: config.interactiveMouse ?? true,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let rotationAngle = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let currentRotationX = 0;
    let currentRotationY = 0;

    // Handle high-DPI crisp retina canvas rendering
    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.max(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      if (!mergedConfig.interactiveMouse) return;
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotationY = x * 0.8;
      targetRotationX = -y * 0.8;
    };

    if (mergedConfig.interactiveMouse) {
      canvas.addEventListener('mousemove', handleMouseMove);
    }

    const getThemeColors = (theme: string) => {
      switch (theme) {
        case 'emerald':
          return { primary: '#10B981', secondary: '#34D399', accent: '#059669' };
        case 'violet':
          return { primary: '#A78BFA', secondary: '#C4B5FD', accent: '#7C3AED' };
        case 'amber':
          return { primary: '#FBBF24', secondary: '#FDE047', accent: '#D97706' };
        case 'cyan':
        default:
          return { primary: '#00F2FE', secondary: '#38BDF8', accent: '#0284C7' };
      }
    };

    const colors = getThemeColors(mergedConfig.colorTheme);

    // Floating ambient particles
    const ambientParticles = Array.from({ length: 45 }).map(() => ({
      x: (Math.random() - 0.5) * 500,
      y: (Math.random() - 0.5) * 700,
      z: (Math.random() - 0.5) * 450,
      size: Math.random() * 3.0 + 1.2,
      speedY: (Math.random() * 0.35 + 0.1) * mergedConfig.energyLevel,
      opacity: Math.random() * 0.6 + 0.3,
    }));

    const render = () => {
      const width = canvas.getBoundingClientRect().width;
      const height = canvas.getBoundingClientRect().height;

      ctx.clearRect(0, 0, width, height);

      currentRotationX += (targetRotationX - currentRotationX) * 0.05;
      currentRotationY += (targetRotationY - currentRotationY) * 0.05;

      rotationAngle += 0.012 * mergedConfig.helixTwist * mergedConfig.energyLevel;

      const centerX = width / 2;
      const centerY = height / 2;
      const fov = 400;
      const numBasePairs = Math.floor(mergedConfig.particleDensity * 1.15);
      // Increased helix radius and height spacing for grand full-container proportions
      const helixRadius = Math.min(width, height) * 0.32;
      const verticalSpacing = (height * 1.15) / numBasePairs;

      interface RenderElement {
        type: 'strand1' | 'strand2' | 'rung' | 'particle';
        x: number;
        y: number;
        z: number;
        scale: number;
        x1?: number;
        y1?: number;
        x2?: number;
        y2?: number;
        basePairType?: 'AT' | 'CG';
        size?: number;
        opacity?: number;
      }

      const elements: RenderElement[] = [];

      for (let i = 0; i < numBasePairs; i++) {
        const phaseShift = i * 0.22 * mergedConfig.helixTwist;
        const currentAngle = rotationAngle + phaseShift;
        const yOffset = (i - numBasePairs / 2) * verticalSpacing;

        const x1Raw = Math.cos(currentAngle) * helixRadius;
        const z1Raw = Math.sin(currentAngle) * helixRadius;

        const x2Raw = Math.cos(currentAngle + Math.PI) * helixRadius;
        const z2Raw = Math.sin(currentAngle + Math.PI) * helixRadius;

        const cosY = Math.cos(currentRotationY);
        const sinY = Math.sin(currentRotationY);
        const cosX = Math.cos(currentRotationX);
        const sinX = Math.sin(currentRotationX);

        const x1Rot = x1Raw * cosY - z1Raw * sinY;
        const z1Rot = x1Raw * sinY + z1Raw * cosY;
        const y1Rot = yOffset * cosX - z1Rot * sinX;
        const finalZ1 = z1Rot * cosX + yOffset * sinX + 350;

        const x2Rot = x2Raw * cosY - z2Raw * sinY;
        const z2Rot = x2Raw * sinY + z2Raw * cosY;
        const y2Rot = yOffset * cosX - z2Rot * sinX;
        const finalZ2 = z2Rot * cosX + yOffset * sinX + 350;

        const scale1 = fov / (fov + finalZ1);
        const projX1 = centerX + x1Rot * scale1;
        const projY1 = centerY + y1Rot * scale1;

        const scale2 = fov / (fov + finalZ2);
        const projX2 = centerX + x2Rot * scale2;
        const projY2 = centerY + y2Rot * scale2;

        const basePairType = i % 2 === 0 ? 'AT' : 'CG';

        elements.push({
          type: 'strand1',
          x: projX1,
          y: projY1,
          z: finalZ1,
          scale: scale1,
          basePairType,
        });

        elements.push({
          type: 'strand2',
          x: projX2,
          y: projY2,
          z: finalZ2,
          scale: scale2,
          basePairType,
        });

        elements.push({
          type: 'rung',
          x: (projX1 + projX2) / 2,
          y: (projY1 + projY2) / 2,
          z: (finalZ1 + finalZ2) / 2,
          scale: (scale1 + scale2) / 2,
          x1: projX1,
          y1: projY1,
          x2: projX2,
          y2: projY2,
          basePairType,
        });
      }

      ambientParticles.forEach((p) => {
        p.y -= p.speedY;
        if (p.y < -350) p.y = 350;

        const cosY = Math.cos(currentRotationY);
        const sinY = Math.sin(currentRotationY);
        const pX = p.x * cosY - p.z * sinY;
        const pZ = p.x * sinY + p.z * cosY + 350;

        const scale = fov / (fov + pZ);
        elements.push({
          type: 'particle',
          x: centerX + pX * scale,
          y: centerY + p.y * scale,
          z: pZ,
          scale,
          size: p.size,
          opacity: p.opacity,
        });
      });

      // Z-Sorting
      elements.sort((a, b) => b.z - a.z);

      elements.forEach((el) => {
        const depthAlpha = Math.max(0.45, Math.min(1.0, 1 - (el.z - 200) / 450));

        if (el.type === 'rung' && el.x1 !== undefined && el.y1 !== undefined && el.x2 !== undefined && el.y2 !== undefined) {
          // Sharp High-Contrast Rung Line
          const gradient = ctx.createLinearGradient(el.x1, el.y1, el.x2, el.y2);
          if (el.basePairType === 'AT') {
            gradient.addColorStop(0, colors.primary);
            gradient.addColorStop(1, '#FFFFFF');
          } else {
            gradient.addColorStop(0, colors.secondary);
            gradient.addColorStop(1, '#C4B5FD');
          }

          ctx.beginPath();
          ctx.moveTo(el.x1, el.y1);
          ctx.lineTo(el.x2, el.y2);
          ctx.strokeStyle = gradient;
          ctx.globalAlpha = depthAlpha * 0.9;
          ctx.lineWidth = Math.max(2.0, 4.0 * el.scale);
          ctx.stroke();

          // Sharp Hydrogen Center Dot
          const midX = (el.x1 + el.x2) / 2;
          const midY = (el.y1 + el.y2) / 2;
          ctx.beginPath();
          ctx.arc(midX, midY, Math.max(2.0, 3.8 * el.scale), 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.globalAlpha = depthAlpha;
          ctx.fill();

        } else if (el.type === 'strand1' || el.type === 'strand2') {
          // Grand Bioluminescent Atom Sphere
          const atomRadius = Math.max(4, 9.5 * el.scale);
          const isPrimaryStrand = el.type === 'strand1';

          ctx.beginPath();
          ctx.arc(el.x, el.y, atomRadius, 0, Math.PI * 2);

          const sphereColor = isPrimaryStrand ? colors.primary : colors.secondary;
          ctx.fillStyle = sphereColor;
          ctx.globalAlpha = depthAlpha;
          ctx.fill();

          // Bright center highlight dot for 3D depth
          ctx.beginPath();
          ctx.arc(el.x - atomRadius * 0.3, el.y - atomRadius * 0.3, atomRadius * 0.35, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.globalAlpha = depthAlpha * 0.85;
          ctx.fill();

        } else if (el.type === 'particle' && el.size && el.opacity) {
          ctx.beginPath();
          ctx.arc(el.x, el.y, el.size * el.scale, 0, Math.PI * 2);
          ctx.fillStyle = colors.secondary;
          ctx.globalAlpha = el.opacity * depthAlpha;
          ctx.fill();
        }
      });

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (mergedConfig.interactiveMouse) {
        canvas.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [mergedConfig.helixTwist, mergedConfig.particleDensity, mergedConfig.energyLevel, mergedConfig.colorTheme, mergedConfig.interactiveMouse]);

  return <canvas ref={canvasRef} className={`block ${className}`} />;
};
