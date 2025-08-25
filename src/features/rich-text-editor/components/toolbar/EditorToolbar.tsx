import React, { useEffect } from 'react';
import { Undo, Redo, Bold, Italic, Underline } from 'lucide-react';
import { Toolbar, Button, ButtonGroup, Spacer } from '@/components';
import { useEditorContext } from '../../context';
import { useForceUpdate } from '../../hooks';
import {
  HeadingMenu,
  ListMenu,
  AlignMenu,
  ColorMenu,
  HighlightMenu,
  FormatMenu,
  TableMenu,
} from '../../menus';
import { LinkControl, ImageControl, VideoControl } from '../../controls';
import { ThemeToggleButton } from './theme-toggle';
import type { EditorToolbarProps } from './types';

export const EditorToolbar: React.FC<EditorToolbarProps> = ({ themeToggleEnabled = true }) => {
  const { editor } = useEditorContext();
  const forceUpdate = useForceUpdate();

  useEffect(() => {
    if (!editor) return;

    editor.on('transaction', () => {
      forceUpdate();
    });

    return () => {
      editor.off('transaction');
    };
  }, [editor, forceUpdate]);

  if (!editor) {
    return null;
  }

  return (
    <Toolbar>
      <ButtonGroup>
        <Button
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          aria-label="Deshacer última acción"
        >
          <Undo />
        </Button>
        <Button
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          aria-label="Rehacer última acción"
        >
          <Redo />
        </Button>
      </ButtonGroup>
      <Spacer />
      <ButtonGroup>
        <HeadingMenu />
      </ButtonGroup>
      <Spacer />

      <ButtonGroup>
        <Button
          onClick={() => editor.chain().focus().toggleBold().run()}
          data-active-state={editor.isActive('bold') ? 'on' : 'off'}
          aria-label="Aplicar formato negrita"
        >
          <Bold />
        </Button>
        <Button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          data-active-state={editor.isActive('italic') ? 'on' : 'off'}
          aria-label="Aplicar formato cursiva"
        >
          <Italic />
        </Button>

        <ButtonGroup>
          <Button
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            data-active-state={editor.isActive('underline') ? 'on' : 'off'}
            aria-label="Aplicar formato subrayado"
          >
            <Underline />
          </Button>
          <FormatMenu />
        </ButtonGroup>
      </ButtonGroup>
      <Spacer />
      <ListMenu />
      <AlignMenu />
      <Spacer />
      <ColorMenu />
      <HighlightMenu />
      <Spacer />
      <ImageControl />
      <VideoControl />
      <Spacer />
      <LinkControl />
      <TableMenu />
      <Spacer />
      <ThemeToggleButton enabled={themeToggleEnabled} />
    </Toolbar>
  );
};
