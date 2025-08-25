import { createContext, useContext } from 'react';
import type { EditorContextType } from '../types';

export const EditorContext = createContext<EditorContextType>({
  editor: null,
  isPreviewMode: false,
  togglePreviewMode: () => {},
});

export const useEditorContext = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditorContext debe ser usado dentro de un EditorProvider');
  }
  return context;
};
