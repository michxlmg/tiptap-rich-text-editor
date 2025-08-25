import React from 'react';
import { AlignLeft, AlignCenter, AlignRight, AlignJustify, ChevronDown } from 'lucide-react';
import { Dropdown, DropdownItem, Button } from '@/components';
import { useEditorContext } from '../../context';

export const AlignMenu: React.FC = () => {
  const { editor } = useEditorContext();
  if (!editor) return null;

  const getActiveAlignIcon = () => {
    if (editor.isActive({ textAlign: 'center' })) return <AlignCenter />;
    if (editor.isActive({ textAlign: 'right' })) return <AlignRight />;
    if (editor.isActive({ textAlign: 'justify' })) return <AlignJustify />;
    return <AlignLeft />;
  };

  return (
    <Dropdown
      trigger={
        <Button
          variant="ghost"
          data-active-state={
            editor.isActive({ textAlign: 'center' }) ||
            editor.isActive({ textAlign: 'right' }) ||
            editor.isActive({ textAlign: 'justify' })
              ? 'on'
              : 'off'
          }
        >
          {getActiveAlignIcon()}
          <ChevronDown size={16} style={{ marginLeft: '0.25rem' }} />
        </Button>
      }
    >
      <DropdownItem
        onClick={() => editor.chain().focus().setTextAlign('left').run()}
        isActive={editor.isActive({ textAlign: 'left' })}
      >
        <AlignLeft size={16} style={{ marginRight: '0.5rem' }} />
        Izquierda
      </DropdownItem>
      <DropdownItem
        onClick={() => editor.chain().focus().setTextAlign('center').run()}
        isActive={editor.isActive({ textAlign: 'center' })}
      >
        <AlignCenter size={16} style={{ marginRight: '0.5rem' }} />
        Centro
      </DropdownItem>
      <DropdownItem
        onClick={() => editor.chain().focus().setTextAlign('right').run()}
        isActive={editor.isActive({ textAlign: 'right' })}
      >
        <AlignRight size={16} style={{ marginRight: '0.5rem' }} />
        Derecha
      </DropdownItem>
      <DropdownItem
        onClick={() => editor.chain().focus().setTextAlign('justify').run()}
        isActive={editor.isActive({ textAlign: 'justify' })}
      >
        <AlignJustify size={16} style={{ marginRight: '0.5rem' }} />
        Justificado
      </DropdownItem>
    </Dropdown>
  );
};
