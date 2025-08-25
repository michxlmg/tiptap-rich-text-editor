import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';
import { vars } from '@/styles';

export const popover = style({
  position: 'absolute',
  top: 'calc(100% + 0.5rem)',
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 999,
  width: '300px',
  backgroundColor: vars.editor.background,
  border: `1px solid ${vars.editor.border}`,
  borderRadius: vars.editor.radius,
  boxShadow: vars.editor.shadow,
  padding: '0.75rem',
});

export const tabsContainer = style({
  display: 'flex',
  borderBottom: `1px solid ${vars.editor.border}`,
  marginBottom: '0.75rem',
});

export const tabButton = recipe({
  base: {
    padding: '0.5rem 1rem',
    border: 'none',
    background: 'transparent',
    color: vars.editor.textSecondary,
    cursor: 'pointer',
    borderBottom: '2px solid transparent',
    transition: 'all 0.2s ease',
    fontSize: '0.875rem',
    fontWeight: '500',
    ':hover': {
      backgroundColor: vars.editor.buttonHoverBackground,
    },
  },
  variants: {
    active: {
      true: {
        color: vars.editor.iconActiveColor,
        borderBottomColor: vars.editor.iconActiveColor,
      },
      false: {},
    },
  },
});

export const input = style({
  width: '100%',
  padding: '0.5rem',
  border: `1px solid ${vars.editor.border}`,
  borderRadius: '0.375rem',
  backgroundColor: 'transparent',
  color: vars.editor.textPrimary,
  outline: 'none',
  selectors: {
    '&:focus': {
      borderColor: vars.editor.iconActiveColor,
    },
  },
});
