/**
 * Aura Genomics — Core Domain Types
 * Copyright (c) 2026 Aura Synthetic Biology Inc.
 * Author: Computational Biology Frontend Engineering Team
 */

export type BioluminescentTheme = 'cyan' | 'emerald' | 'violet' | 'amber';

export interface DnaSimulationConfig {
  helixTwist: number;
  particleDensity: number;
  energyLevel: number;
  colorTheme: BioluminescentTheme;
  interactiveMouse: boolean;
}

export interface ResearchPipelineStage {
  id: number;
  step: string;
  title: string;
  shortTitle: string;
  badge: string;
  details: string;
  imageUrl: string;
  telemetry: {
    targetGene: string;
    bindingAffinity: string;
    processingSpeed: string;
    confidenceScore: string;
    status: 'COMPLETE' | 'IN-PROGRESS' | 'SIMULATING';
    formula: string;
  };
}

export interface PublicationItem {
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
