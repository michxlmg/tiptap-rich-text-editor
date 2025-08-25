import React from 'react';
import { cn } from '@/lib/tiptap-utils/tiptap-utils';
import { toolbar } from './styles/toolbar.css';
import type { ToolbarProps } from './types/types';

const Toolbar = React.forwardRef<HTMLDivElement, ToolbarProps>(({ className, ...props }, ref) => {
  return <div ref={ref} className={cn(toolbar, className)} {...props} />;
});

Toolbar.displayName = 'Toolbar';

export { Toolbar };
