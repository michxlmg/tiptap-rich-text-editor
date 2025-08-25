import type { Editor } from '@tiptap/react';
import type { ReactNode } from 'react';

export interface EditorContextType {
  editor: Editor | null;
  isPreviewMode: boolean;
  togglePreviewMode: () => void;
}

export interface EditorProviderProps {
  children: ReactNode;
  initialContent?: string;
}
