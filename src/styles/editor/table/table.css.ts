import { globalStyle } from '@vanilla-extract/css';
import { vars } from '@/styles';

// Estilos para tablas
export const tableStyles = globalStyle('.editor-content table', {
  margin: '1.5rem auto',
  width: 'fit-content',
  maxWidth: '100%',
  borderCollapse: 'collapse',
  border: `1px solid ${vars.editor.border}`,
});

// Celdas más compactas
export const tableCellStyles = globalStyle('.editor-content th, .editor-content td', {
  border: `1px solid ${vars.editor.border}`,
  padding: '0.5rem',
  margin: '0',
  lineHeight: '1em',
  verticalAlign: 'middle',
  textAlign: 'center',
  fontSize: '0.85rem',
  position: 'relative',
});

// Estilo de encabezado
export const tableHeaderStyles = globalStyle('.editor-content th', {
  fontWeight: '600',
  backgroundColor: vars.editor.buttonHoverBackground,
  color: vars.editor.textPrimary,
});

// Posicionamiento de celdas
export const tableCellPositionStyles = globalStyle('.editor-content th, .editor-content td', {
  position: 'relative',
});

// Indicador de redimensionamiento de columnas
export const tableColumnResizeStyles = globalStyle(
  '.editor-content th::after, .editor-content td::after',
  {
    content: '',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '4px',
    height: '100%',
    cursor: 'col-resize',
    backgroundColor: 'transparent',
    transition: 'background-color 0.2s ease-in-out',
  }
);

// Estilos para SVG dentro de celdas
export const tableSvgStyles = globalStyle('.editor-content th svg, .editor-content td svg', {
  display: 'block',
  margin: '0 auto',
  verticalAlign: 'middle',
});

// Estilos para elementos dentro de celdas
export const tableCellContentStyles = globalStyle(
  '.editor-content th > * , .editor-content td > *',
  {
    margin: 0,
    padding: 0,
  }
);
