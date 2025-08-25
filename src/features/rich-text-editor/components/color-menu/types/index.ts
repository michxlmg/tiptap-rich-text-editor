/* eslint-disable no-unused-vars */
import React from 'react';

export interface BaseColorMenuProps {
  type: 'text' | 'highlight';
  icon: React.ReactNode;
  ariaLabel: string;
  defaultColor?: string;
}

export interface ColorSwatchProps {
  color: string;
  active?: boolean;
  onClick: (color: string) => void;
}

export interface MenuContentProps {
  previewColor: string;
  onColorSelect: (color: string) => void;
  onApply: () => void;
  onReset: () => void;
  activeTab: 'swatches' | 'custom';
  setActiveTab: (tab: 'swatches' | 'custom') => void;
  colors: { DEFAULT: string[]; MORE: string[] };
  sectionTitle: string;
}
