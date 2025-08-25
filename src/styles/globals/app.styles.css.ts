import { style } from '@vanilla-extract/css';

export const appContainer = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  minHeight: '100vh',
  padding: '2rem',
  backgroundColor: '#ffffff',

  '@media': {
    'screen and (max-width: 768px)': {
      padding: '1rem',
    },
    'screen and (max-width: 480px)': {
      padding: '0.5rem',
    },
  },
});

export const editorWrapper = style({
  width: '100%',
  maxWidth: '800px',
  minWidth: '320px',
  filter: 'drop-shadow(0 1px 2px rgb(0 0 0 / 0.1))',

  '@media': {
    'screen and (max-width: 768px)': {
      maxWidth: '100%',
    },
  },
});
