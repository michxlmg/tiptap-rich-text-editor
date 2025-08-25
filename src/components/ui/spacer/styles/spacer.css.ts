import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme/theme.css';

export const spacer = style({
  width: '1px',
  height: '1.25rem',
  backgroundColor: vars.editor.border,
  margin: '0 0.5rem',
});
