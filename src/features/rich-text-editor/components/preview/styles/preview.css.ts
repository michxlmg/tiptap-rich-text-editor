import { style, globalStyle } from '@vanilla-extract/css';
import { vars } from '@/styles';

export const previewIndicator = style({
  position: 'relative',
});

globalStyle(`${previewIndicator}::before`, {
  content: '"Vista Previa"',
  position: 'absolute',
  top: '0.5rem',
  right: '1rem',
  fontSize: '0.75rem',
  color: vars.editor.textSecondary,
  opacity: 0.6,
  fontWeight: '500',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  zIndex: 10,
  backgroundColor: vars.editor.background,
  padding: '0.25rem 0.5rem',
  borderRadius: '0.25rem',
  border: `1px solid ${vars.editor.border}`,
});
