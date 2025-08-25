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

export const videoPreview = style({
  padding: '0.75rem',
  backgroundColor: vars.editor.buttonHoverBackground,
  borderRadius: '0.375rem',
  fontSize: '0.875rem',
  color: vars.editor.textSecondary,
  marginBottom: '0.75rem',
  border: `1px solid ${vars.editor.border}`,
});

export const previewThumbnail = style({
  width: '100%',
  height: '60px',
  backgroundColor: '#000',
  borderRadius: '0.25rem',
  marginBottom: '0.5rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
  overflow: 'hidden',
});

export const playIcon = style({
  color: 'white',
  fontSize: '1.5rem',
});

export const cancelButton = recipe({
  base: {
    padding: '0.5rem 1rem',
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
    padding: '0.5rem 1rem',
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

export const helpText = style({
  fontSize: '0.75rem',
  color: vars.editor.textSecondary,
  fontStyle: 'italic',
  marginTop: '0.25rem',
});

export const errorText = style({
  fontSize: '0.75rem',
  color: '#DC2626',
  marginTop: '0.25rem',
  fontWeight: '500',
});
