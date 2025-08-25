import React, { useState, useCallback } from 'react';
import { EditorContext } from '../context/use-editor-context';
import { useTextRichEditor } from '../../hooks';
import type { EditorProviderProps } from '../types';

export const EditorProvider: React.FC<EditorProviderProps> = ({ children, initialContent }) => {
  const editor = useTextRichEditor({
    content: initialContent,
  });

  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const togglePreviewMode = useCallback(() => {
    setIsPreviewMode(prev => !prev);
  }, []);

  return (
    <EditorContext.Provider value={{ editor, isPreviewMode, togglePreviewMode }}>
      {children}
    </EditorContext.Provider>
  );
};
