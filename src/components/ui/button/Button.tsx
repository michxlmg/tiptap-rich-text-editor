import React from 'react';
import { cn } from '@/lib/tiptap-utils/tiptap-utils';
import { buttonBase, buttonGroup, buttonVariants } from './styles/button.css';
import type { ButtonProps } from './types/types';

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, variant = 'default', ...props }, ref) => {
    return (
      <button ref={ref} className={cn(buttonBase, buttonVariants[variant], className)} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export const ButtonGroup = React.forwardRef<HTMLDivElement, React.ComponentProps<'div'>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn(buttonGroup, className)} role="group" {...props}>
        {children}
      </div>
    );
  }
);
ButtonGroup.displayName = 'ButtonGroup';
