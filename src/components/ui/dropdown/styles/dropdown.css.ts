import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme/theme.css';

export const dropdownMenu = style({
  position: 'relative',
});

export const dropdownItemsContainer = style({
  position: 'absolute',
  top: 'calc(100% + 0.5rem)',
  left: 0,
  zIndex: 50,
  minWidth: '12rem',
  backgroundColor: vars.editor.background,
  border: `1px solid ${vars.editor.border}`,
  borderRadius: vars.editor.radius,
  boxShadow: vars.editor.shadow,
  padding: '0.5rem',
});

export const dropdownItem = style({
  display: 'block',
  width: '100%',
  padding: '0.5rem 0.75rem',
  borderRadius: '0.375rem',
  textAlign: 'left',
  fontSize: '0.875rem',
  border: 'none',
  backgroundColor: 'transparent',
  color: vars.editor.textPrimary,
  cursor: 'pointer',
  transition: 'background-color 0.2s ease',

  selectors: {
    '&:hover': {
      backgroundColor: vars.editor.buttonHoverBackground,
    },
    '&[data-active-item="true"]': {
      backgroundColor: vars.editor.buttonActiveBackground,
    },
    '&[data-headlessui-state="active"]': {
      backgroundColor: vars.editor.buttonHoverBackground,
    },
  },
});
