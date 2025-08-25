import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Dropdown, DropdownItem, Button } from '@/components';
import { useEditorContext } from '../../context';

export const HeadingMenu: React.FC = () => {
  const { editor } = useEditorContext();
  if (!editor) return null;

  const getActiveHeading = () => {
    if (editor.isActive('heading', { level: 1 })) return 'Título 1';
    if (editor.isActive('heading', { level: 2 })) return 'Título 2';
    if (editor.isActive('heading', { level: 3 })) return 'Título 3';
    if (editor.isActive('heading', { level: 4 })) return 'Título 4';
    return 'Párrafo';
  };

  return (
    <Dropdown
      trigger={
        <Button
          variant="ghost"
          data-active-state={
            editor.isActive('heading') || editor.isActive('paragraph') ? 'on' : 'off'
          }
        >
          {getActiveHeading()}
          <ChevronDown size={16} style={{ marginLeft: '0.5rem' }} />
        </Button>
      }
    >
      <DropdownItem
        onClick={() => editor.chain().focus().setParagraph().run()}
        isActive={editor.isActive('paragraph')}
      >
        Párrafo
      </DropdownItem>
      <DropdownItem
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        isActive={editor.isActive('heading', { level: 1 })}
      >
        Título 1
      </DropdownItem>
      <DropdownItem
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        isActive={editor.isActive('heading', { level: 2 })}
      >
        Título 2
      </DropdownItem>
      <DropdownItem
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        isActive={editor.isActive('heading', { level: 3 })}
      >
        Título 3
      </DropdownItem>
      <DropdownItem
        onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
        isActive={editor.isActive('heading', { level: 4 })}
      >
        Título 4
      </DropdownItem>
    </Dropdown>
  );
};
