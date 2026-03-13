import React from 'react';

export interface LegendItem {
  label: string;
  color?: string;
  size?: number;
  icon?: React.ReactNode;
  height?: number;
}

export interface ChartDetail {
  id: string;
  title: string;
  icon: React.ReactNode;
  definition: string;
  technicalNote: string;
  pros: { category: string; content: string }[];
  cons: { category: string; content: string }[];
  scenarios: { field: string; description: string }[];
  caseStudy: {
    title: string;
    context: string;
    solution: string;
    impact: string;
  };
  principles: { title: string; description: string }[];
  dataRequirements: string[];
  legend: {
    type: 'color' | 'size' | 'height' | 'icon' | 'line' | 'density';
    title: string;
    items: LegendItem[];
  };
}
