import { style } from '@vanilla-extract/css';
import { vars } from '@/styles';

export const scrollable = style({
  overflowY: 'auto',
  scrollbarWidth: 'thin',
  scrollbarColor: `${vars.editor.scrollThumb} transparent`,

  selectors: {
    '&::-webkit-scrollbar': {
      width: '8px',
    },
    '&::-webkit-scrollbar-track': {
      background: 'transparent',
    },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: vars.editor.scrollThumb,
      borderRadius: '4px',
      border: '2px solid transparent',
      backgroundClip: 'content-box',
    },
    '&::-webkit-scrollbar-thumb:hover': {
      backgroundColor: vars.editor.scrollThumb,
      opacity: 0.8,
    },
  },
});
