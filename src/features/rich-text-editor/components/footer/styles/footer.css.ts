import { style } from '@vanilla-extract/css';
import { vars } from '@/styles';

export const footer = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0.75rem 1rem',
  borderTop: `1px solid ${vars.editor.border}`,
  backgroundColor: 'transparent',
  minHeight: '3rem',
});

export const footerStats = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  color: vars.editor.textSecondary,
  opacity: 0.7,
});

export const footerActions = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
});
