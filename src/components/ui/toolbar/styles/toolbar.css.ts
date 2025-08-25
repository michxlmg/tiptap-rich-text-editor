import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme/theme.css';

export const toolbar = style({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: vars.editor.toolbarBackground,
  padding: '0.3rem',
  borderBottom: `1px solid ${vars.editor.border}`,
  borderTopLeftRadius: vars.editor.radius,
  borderTopRightRadius: vars.editor.radius,
  position: 'relative',

  '@media': {
    'screen and (max-width: 768px)': {
      flexWrap: 'wrap',
    },
    'screen and (max-width: 480px)': {
      flexWrap: 'wrap',
    },
  },
});
