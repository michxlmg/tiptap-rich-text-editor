import React from 'react';
import {
  ChevronDown,
  CaseSensitive,
  Strikethrough,
  Superscript,
  Subscript,
  Code2,
} from 'lucide-react';
import { Dropdown, DropdownItem, Button } from '@/components';
import { useEditorContext } from '../../context';

export const FormatMenu: React.FC = () => {
  const { editor } = useEditorContext();
  if (!editor) return null;

  return (
    <Dropdown
      trigger={
        <Button
          variant="ghost"
          aria-label="Más opciones de formato"
          data-active-state={
            editor.isActive('strike') ||
            editor.isActive('superscript') ||
            editor.isActive('subscript') ||
            editor.isActive('codeBlock')
              ? 'on'
              : 'off'
          }
        >
          <CaseSensitive size={16} />
          <ChevronDown size={16} style={{ marginLeft: '0.25rem' }} />
        </Button>
      }
    >
      <DropdownItem
        onClick={() => editor.chain().focus().toggleStrike().run()}
        isActive={editor.isActive('strike')}
      >
        <Strikethrough size={16} style={{ marginRight: '0.5rem' }} />
        Tachado
      </DropdownItem>
      <DropdownItem
        onClick={() => editor.chain().focus().toggleSuperscript().run()}
        isActive={editor.isActive('superscript')}
      >
        <Superscript size={16} style={{ marginRight: '0.5rem' }} />
        Superíndice
      </DropdownItem>
      <DropdownItem
        onClick={() => editor.chain().focus().toggleSubscript().run()}
        isActive={editor.isActive('subscript')}
      >
        <Subscript size={16} style={{ marginRight: '0.5rem' }} />
        Subíndice
      </DropdownItem>
      <DropdownItem
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        isActive={editor.isActive('codeBlock')}
      >
        <Code2 size={16} style={{ marginRight: '0.5rem' }} />
        Bloque de código
      </DropdownItem>
    </Dropdown>
  );
};
