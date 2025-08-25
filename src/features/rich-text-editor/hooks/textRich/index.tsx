import { useEditor, type EditorOptions } from '@tiptap/react';
import { editorExtensions } from '../../config';

type UseTextRichEditorProps = Partial<Omit<EditorOptions, 'extensions'>>;

export const useTextRichEditor = (props: UseTextRichEditorProps = {}) => {
  const editor = useEditor({
    extensions: editorExtensions,
    ...props,
  });

  return editor;
};
