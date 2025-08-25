import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';
import { vars } from '@/styles';

export const popover = style({
  position: 'absolute',
  top: 'calc(100% + 0.5rem)',
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 999,
  width: '320px',
  backgroundColor: vars.editor.background,
  border: `1px solid ${vars.editor.border}`,
  borderRadius: vars.editor.radius,
  boxShadow: vars.editor.shadow,
  padding: '1rem',
});

export const inputContainer = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
});

export const input = style({
  width: '100%',
  padding: '0.5rem',
  border: `1px solid ${vars.editor.border}`,
  borderRadius: '0.375rem',
  backgroundColor: 'transparent',
  color: vars.editor.textPrimary,
  outline: 'none',
  fontSize: '0.875rem',
  selectors: {
    '&:focus': {
      borderColor: vars.editor.iconActiveColor,
      boxShadow: `0 0 0 3px ${vars.editor.focusRing}`,
    },
    '&::placeholder': {
      color: vars.editor.textSecondary,
    },
  },
});

export const buttonGroup = style({
  display: 'flex',
  gap: '0.5rem',
  justifyContent: 'flex-end',
});

export const linkPreview = style({
  padding: '0.5rem',
  backgroundColor: vars.editor.buttonHoverBackground,
  borderRadius: '0.375rem',
  fontSize: '0.875rem',
  color: vars.editor.textSecondary,
  wordBreak: 'break-all',
  marginBottom: '0.75rem',
});

export const removeButton = recipe({
  base: {
    padding: '0.5rem',
    border: 'none',
    borderRadius: '0.375rem',
    cursor: 'pointer',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    backgroundColor: '#DC2626',
    color: 'white',
    ':hover': {
      backgroundColor: '#B91C1C',
    },
  },
});

export const cancelButton = recipe({
  base: {
    padding: '0.5rem',
    border: `1px solid ${vars.editor.border}`,
    borderRadius: '0.375rem',
    cursor: 'pointer',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    backgroundColor: 'transparent',
    color: vars.editor.textSecondary,
    ':hover': {
      backgroundColor: vars.editor.buttonHoverBackground,
    },
  },
});

export const confirmButton = recipe({
  base: {
    padding: '0.5rem',
    border: 'none',
    borderRadius: '0.375rem',
    cursor: 'pointer',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    backgroundColor: vars.editor.iconActiveColor,
    color: 'white',
    ':hover': {
      opacity: 0.9,
    },
    ':disabled': {
      backgroundColor: vars.editor.textSecondary,
      cursor: 'not-allowed',
      opacity: 0.5,
    },
  },
});
