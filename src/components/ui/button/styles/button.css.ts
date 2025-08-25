import { style, styleVariants, globalStyle } from '@vanilla-extract/css';
import { vars } from '@/styles/theme/theme.css';

export const buttonGroup = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.125rem',

  '@media': {
    'screen and (max-width: 768px)': {
      flexWrap: 'wrap',
    },
    'screen and (max-width: 480px)': {
      flexWrap: 'wrap',
    },
  },
});

export const buttonBase = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0.5rem',
  height: '2rem',
  minWidth: '2rem',
  borderRadius: '0.375rem',
  border: 'none',
  background: 'transparent',
  color: vars.editor.textPrimary,
  cursor: 'pointer',
  transition: 'all 0.2s ease',

  selectors: {
    '&:disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
    },
    '&:hover:not(:disabled)': {
      backgroundColor: vars.editor.buttonHoverBackground,
    },
    '&[data-active-state="on"]:not(:disabled)': {
      backgroundColor: vars.editor.buttonActiveBackground,
      color: vars.editor.buttonActiveText,
    },
  },
});

globalStyle(`${buttonBase} svg`, {
  width: '1rem',
  height: '1rem',
  color: vars.editor.iconColor,
  transition: 'color 0.2s ease',
});

globalStyle(`${buttonBase}[data-active-state="on"]:not(:disabled) svg`, {
  color: vars.editor.iconActiveColor,
});

export const buttonVariants = styleVariants({
  default: {},
  ghost: {},
});
