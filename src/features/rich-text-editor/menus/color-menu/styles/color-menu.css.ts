import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';
import { vars } from '@/styles';

export const popover = style({
  position: 'absolute',
  top: 'calc(100% + 0.5rem)',
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 999,
  width: '280px',
  backgroundColor: vars.editor.background,
  border: `1px solid ${vars.editor.border}`,
  borderRadius: vars.editor.radius,
  boxShadow: vars.editor.shadow,
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
});

export const tabsContainer = style({
  display: 'flex',
  borderBottom: `1px solid ${vars.editor.border}`,
  padding: '0.25rem',
});

export const tabButton = recipe({
  base: {
    flex: 1,
    padding: '0.5rem',
    fontSize: '0.875rem',
    border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    borderRadius: '0.25rem',
    color: vars.editor.textSecondary,
    transition: 'background-color 0.2s, color 0.2s',
    ':hover': {
      backgroundColor: vars.editor.buttonHoverBackground,
    },
  },
  variants: {
    active: {
      true: {
        backgroundColor: vars.editor.buttonActiveBackground,
        color: vars.editor.textPrimary,
        fontWeight: 600,
      },
      false: {},
    },
  },
  defaultVariants: {
    active: false,
  },
});

export const sectionTitle = style({
  fontSize: '0.75rem',
  fontWeight: 600,
  color: vars.editor.textSecondary,
  padding: '0 0.5rem 0.25rem',
  textTransform: 'uppercase',
});

export const swatchGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(9, 1fr)',
  gap: '0.25rem',
  marginBottom: '0.5rem',
  padding: '0 0.5rem',
});

export const colorSwatch = recipe({
  base: {
    width: '1.5rem',
    height: '1.5rem',
    borderRadius: '50%',
    border: '1px solid transparent',
    cursor: 'pointer',
    transition: 'transform 0.1s, border-color 0.1s',
    ':hover': {
      transform: 'scale(1.1)',
    },
  },
  variants: {
    active: {
      true: {
        borderColor: vars.editor.iconActiveColor,
        transform: 'scale(1.1)',
      },
      false: {},
    },
  },
  defaultVariants: {
    active: false,
  },
});

export const customPickerContainer = style({
  padding: '0.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
});

export const hexInputContainer = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
});

export const hexInput = style({
  width: '100%',
  border: 'none',
  background: vars.editor.buttonHoverBackground,
  color: vars.editor.textPrimary,
  padding: '0.25rem',
  borderRadius: '0.25rem',
  outline: 'none',
  fontFamily: 'monospace',
});

export const actionsContainer = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '0.5rem',
  padding: '0.5rem',
  borderTop: `1px solid ${vars.editor.border}`,
});
