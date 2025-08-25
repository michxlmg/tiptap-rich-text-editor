import React, { useEffect, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import { useEditorContext } from '../../context';
import { editorExtensions } from '../../config';
import { editorContentCss } from '../editor-content';
import { previewIndicator } from './styles/preview.css';
import '@/styles';

export const Preview: React.FC = () => {
  const { editor: mainEditor } = useEditorContext();
  const contentRef = useRef<string>('');

  const previewEditor = useEditor({
    extensions: editorExtensions,
    content: '',
    editable: false,
    editorProps: {
      attributes: {
        class: 'preview-editor',
      },
    },
  });

  useEffect(() => {
    if (mainEditor && previewEditor) {
      const currentContent = mainEditor.getHTML();

      if (currentContent !== contentRef.current) {
        contentRef.current = currentContent;
        previewEditor.commands.setContent(currentContent);
      }
    }
  }, [mainEditor, previewEditor]);

  return (
    <div className={`${editorContentCss} ${previewIndicator} editor-content`}>
      <EditorContent editor={previewEditor} />
    </div>
  );
};
