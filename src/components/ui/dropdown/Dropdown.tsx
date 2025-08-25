import React from 'react';
import { Menu, Transition } from '@headlessui/react';
import { cn } from '@/lib/tiptap-utils/tiptap-utils';
import { dropdownMenu, dropdownItemsContainer, dropdownItem } from './styles/dropdown.css';
import type { DropdownProps, DropdownItemProps } from './types/types';

export const Dropdown: React.FC<DropdownProps> = ({ trigger, children }) => {
  return (
    <Menu as="div" className={dropdownMenu}>
      <Menu.Button as="div">{trigger}</Menu.Button>
      <Transition
        as={React.Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className={dropdownItemsContainer}>{children}</Menu.Items>
      </Transition>
    </Menu>
  );
};

export const DropdownItem: React.FC<DropdownItemProps> = ({ isActive, className, ...props }) => {
  return (
    <Menu.Item>
      {() => (
        <button className={cn(dropdownItem, className)} data-active-item={isActive} {...props} />
      )}
    </Menu.Item>
  );
};
