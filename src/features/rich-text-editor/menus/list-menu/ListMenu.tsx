import React from 'react';
import { List, ListOrdered, CheckSquare, ChevronDown } from 'lucide-react';
import { Dropdown, DropdownItem, Button } from '@/components';
import { useEditorContext } from '../../context';

export const ListMenu: React.FC = () => {
  const { editor } = useEditorContext();
  if (!editor) return null;

  const getActiveListIcon = () => {
    if (editor.isActive('bulletList')) return <List />;
    if (editor.isActive('orderedList')) return <ListOrdered />;
    if (editor.isActive('taskList')) return <CheckSquare />;
    return <List />;
  };

  return (
    <Dropdown
      trigger={
        <Button
          variant="ghost"
          data-active-state={
            editor.isActive('bulletList') ||
            editor.isActive('orderedList') ||
            editor.isActive('taskList')
              ? 'on'
              : 'off'
          }
        >
          {getActiveListIcon()}
          <ChevronDown size={16} style={{ marginLeft: '0.25rem' }} />
        </Button>
      }
    >
      <DropdownItem
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        isActive={editor.isActive('bulletList')}
      >
        <List size={16} style={{ marginRight: '0.5rem' }} />
        Lista de viñetas
      </DropdownItem>
      <DropdownItem
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        isActive={editor.isActive('orderedList')}
      >
        <ListOrdered size={16} style={{ marginRight: '0.5rem' }} />
        Lista numerada
      </DropdownItem>
      <DropdownItem
        onClick={() => editor.chain().focus().toggleTaskList().run()}
        isActive={editor.isActive('taskList')}
      >
        <CheckSquare size={16} style={{ marginRight: '0.5rem' }} />
        Lista de tareas
      </DropdownItem>
    </Dropdown>
  );
};
