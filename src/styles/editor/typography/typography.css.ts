import { globalStyle } from '@vanilla-extract/css';
import { vars } from '@/styles';

// Estilos para párrafos
export const paragraphStyles = globalStyle('.editor-content p', {
  margin: '0 0 1rem',
  color: vars.editor.textSecondary,
  lineHeight: 1.6,
  fontSize: '15px',
});

// Estilos para encabezados
export const headingStyles = globalStyle(
  '.editor-content h1, .editor-content h2, .editor-content h3, .editor-content h4',
  {
    color: vars.editor.textPrimary,
    lineHeight: 1.2,
    margin: '1.5rem 0 1rem',
    overflowWrap: 'break-word',
    wordWrap: 'break-word',
    wordBreak: 'break-word',
  }
);

// Estilos específicos para H1
export const h1Styles = globalStyle('.editor-content h1', {
  fontSize: '26px',
  fontWeight: '700',
});

// Estilos específicos para H2
export const h2Styles = globalStyle('.editor-content h2', {
  fontSize: '24px',
  fontWeight: '600',
});

// Estilos específicos para H3
export const h3Styles = globalStyle('.editor-content h3', {
  fontSize: '19px',
  fontWeight: '600',
});

// Estilos específicos para H4
export const h4Styles = globalStyle('.editor-content h4', {
  fontSize: '15px',
  fontWeight: '600',
});

// Estilos para blockquotes
export const blockquoteStyles = globalStyle('.editor-content blockquote', {
  margin: '1rem 0',
  paddingLeft: '1rem',
  borderLeft: `3px solid ${vars.editor.border}`,
  color: vars.editor.textSecondary,
  fontStyle: 'italic',
  overflowWrap: 'break-word',
  wordWrap: 'break-word',
  wordBreak: 'break-word',
});

// Estilos para subrayado
export const underlineStyles = globalStyle('.editor-content u', {
  textDecoration: 'underline',
});

// Estilos para superíndice
export const superscriptStyles = globalStyle('.editor-content sup', {
  verticalAlign: 'super',
  fontSize: '0.75em',
  lineHeight: 0,
  position: 'relative',
  top: '-0.4em',
  fontVariantPosition: 'super',
});

// Estilos para subíndice
export const subscriptStyles = globalStyle('.editor-content sub', {
  verticalAlign: 'sub',
  fontSize: '0.75em',
  lineHeight: 0,
  position: 'relative',
  bottom: '-0.25em',
  fontVariantPosition: 'sub',
});

// Estilos comunes para sup y sub
export const supSubCommonStyles = globalStyle('.editor-content sup, .editor-content sub', {
  fontWeight: 'inherit',
  letterSpacing: '0.01em',
  color: 'inherit',
  userSelect: 'inherit',
  textRendering: 'optimizeLegibility',
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
});

// Estilos específicos para contenido matemático
export const mathSupStyles = globalStyle(
  '.editor-content .math sup, .editor-content .formula sup',
  {
    fontSize: '0.7em',
    top: '-0.5em',
  }
);

export const mathSubStyles = globalStyle(
  '.editor-content .math sub, .editor-content .formula sub',
  {
    fontSize: '0.7em',
    bottom: '-0.3em',
  }
);

// Estilos para sup sup y sub sub
export const supSupStyles = globalStyle('.editor-content sup sup, .editor-content sub sub', {
  fontSize: '0.85em',
});

// Estilos para sup sub y sub sup
export const supSubMixedStyles = globalStyle('.editor-content sup sub, .editor-content sub sup', {
  fontSize: '0.85em',
  verticalAlign: 'baseline',
  position: 'relative',
  top: 'auto',
  bottom: 'auto',
});

// Mejoras para modo oscuro
export const darkModeSupSubStyles = globalStyle(
  '[data-theme="dark"] .editor-content sup, [data-theme="dark"] .editor-content sub',
  {
    opacity: 0.95,
  }
);

// Soporte para impresión
export const printSupStyles = globalStyle('@media print .editor-content sup', {
  fontSize: '0.8em',
  fontWeight: 'normal',
});

export const printSubStyles = globalStyle('@media print .editor-content sub', {
  fontSize: '0.8em',
  fontWeight: 'normal',
});
