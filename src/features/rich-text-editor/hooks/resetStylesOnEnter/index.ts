import { useEffect } from 'react';
import { useEditorContext } from '../../context';

export const useResetStylesOnEnter = () => {
  const { editor } = useEditorContext();

  useEffect(() => {
    if (!editor) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        const { $from } = editor.state.selection;
        if ($from.parent.type.name === 'paragraph') {
          editor
            .chain()
            .focus()
            .unsetBold()
            .unsetItalic()
            .unsetUnderline()
            .unsetStrike()
            .unsetSuperscript()
            .unsetSubscript()
            .unsetHighlight()
            .setTextAlign('left')
            .run();
        }
      }
    };

    const editorElement = editor.view.dom;
    editorElement.addEventListener('keydown', handleKeyDown);

    return () => {
      editorElement.removeEventListener('keydown', handleKeyDown);
    };
  }, [editor]);
};
