import { style } from '@vanilla-extract/css';
import { vars } from '@/styles';

export const editorLayout = style({
  display: 'flex',
  flexDirection: 'column',
  maxWidth: '100%',
  width: '100%',
  margin: '0 auto',
});

export const editorThemeContainer = style({
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: vars.editor.background,
  color: vars.editor.textPrimary,
  width: '100%',
  height: '100%',
  border: `1px solid ${vars.editor.border}`,
  borderRadius: vars.editor.radius,
  boxShadow: vars.editor.shadow,
  overflow: 'hidden',
});
