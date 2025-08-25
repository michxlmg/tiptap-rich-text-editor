import { createThemeContract, assignVars, globalStyle } from '@vanilla-extract/css';

export const vars = createThemeContract({
  editor: {
    background: null,
    border: null,
    radius: null,
    textPrimary: null,
    textSecondary: null,
    toolbarBackground: null,
    buttonHoverBackground: null,
    buttonActiveBackground: null,
    buttonActiveText: null,
    iconColor: null,
    iconActiveColor: null,
    shadow: null,
    focusRing: null,
    scrollThumb: null,
  },
  font: {
    body: null,
  },
});

// Temas
const lightTheme = {
  editor: {
    background: '#ffffff',
    border: '#D8DADF',
    radius: '0.75rem',
    textPrimary: '#111827',
    textSecondary: '#111827',
    toolbarBackground: '#ffffff',
    buttonHoverBackground: '#F3F4F6',
    buttonActiveBackground: '#0F16240D',
    buttonActiveText: '#111827',
    iconColor: '#4A4F59',
    iconActiveColor: '#2563EB',
    shadow:
      '0 0 0 1px rgba(209, 217, 224, 0.502), 0 6px 12px -3px rgba(37, 41, 46, 0.039), 0 6px 18px 0 rgba(37, 41, 46, 0.122)',
    focusRing: '0 0 0 3px rgba(59, 130, 246, 0.5)',
    scrollThumb: '#BFC3CA',
  },
  font: {
    body: '"DM Sans", sans-serif',
  },
};

const darkTheme = {
  editor: {
    background: '#0E0E11',
    border: '#1C1C1E',
    radius: '0.75rem',
    textPrimary: '#F5F5F5',
    textSecondary: '#F5F5F5',
    toolbarBackground: '#0E0E11',
    buttonHoverBackground: '#1A1A1D',
    buttonActiveBackground: '#E7E7F312',
    buttonActiveText: '#F5F5F5',
    iconColor: '#BFC3CA',
    iconActiveColor: '#2563EB',
    shadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    scrollThumb: '#353940',
    focusRing: '0 0 0 3px rgba(59, 130, 246, 0.5)',
  },
  font: {
    body: '"DM Sans", sans-serif',
  },
};

// Tema por defecto (claro)
globalStyle(':root', {
  vars: assignVars(vars, lightTheme),
});

// Tema claro explícito
globalStyle(':root.light-theme', {
  vars: assignVars(vars, lightTheme),
});

// Tema oscuro explícito (solo cuando se aplica la clase)
globalStyle(':root.dark-theme', {
  vars: assignVars(vars, darkTheme),
});

// preferencia del sistema cuando useSystemPreference está activo
globalStyle(':root:not(.light-theme):not(.dark-theme)', {
  '@media': {
    '(prefers-color-scheme: dark)': {
      vars: assignVars(vars, darkTheme),
    },
  },
});

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

globalStyle('body', {
  margin: 0,
  padding: 0,
  fontFamily: vars.font.body,
  lineHeight: 1.5,
});
