import React from 'react';
import { editorLayout, editorThemeContainer } from './styles/editor-layout.css';
import type { EditorLayoutProps } from './types';

export const EditorLayout: React.FC<EditorLayoutProps> = ({ children, className }) => {
  return (
    <div className={`${editorLayout} ${className || ''}`}>
      <div className={editorThemeContainer}>{children}</div>
    </div>
  );
};
