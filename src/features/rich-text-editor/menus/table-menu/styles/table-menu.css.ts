import { style } from '@vanilla-extract/css';
import { vars } from '@/styles';

export const popover = style({
  position: 'absolute',
  top: 'calc(100% + 0.5rem)',
  right: '0',
  zIndex: 50,
  width: '220px',
  backgroundColor: vars.editor.background,
  border: `1px solid ${vars.editor.border}`,
  borderRadius: vars.editor.radius,
  boxShadow: vars.editor.shadow,
  padding: '0.75rem',
});

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(10, 1fr)',
  gap: '4px',
});

export const cell = style({
  width: '16px',
  height: '16px',
  border: `1px solid ${vars.editor.border}`,
  borderRadius: '2px',
  cursor: 'pointer',
  transition: 'background-color 0.1s ease',
});

export const cellHovered = style({
  backgroundColor: vars.editor.iconActiveColor,
  borderColor: vars.editor.iconActiveColor,
});

export const dimensionIndicator = style({
  marginTop: '0.5rem',
  textAlign: 'center',
  fontSize: '0.75rem',
  color: vars.editor.textSecondary,
});
