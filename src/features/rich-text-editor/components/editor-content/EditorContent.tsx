import React from 'react';
import { EditorContent as TiptapEditorContent } from '@tiptap/react';
import { useEditorContext } from '../../context';
import { useResetStylesOnEnter } from '../../hooks';
import { editorContentCss } from './index';

export const EditorContent: React.FC = () => {
  const { editor } = useEditorContext();

  useResetStylesOnEnter();

  return (
    <TiptapEditorContent
      editor={editor}
      className={`${editorContentCss} editor-content`}
      role="textbox"
      aria-label="Editor de texto enriquecido"
      aria-multiline="true"
    />
  );
};
