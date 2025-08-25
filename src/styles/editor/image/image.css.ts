import { globalStyle } from '@vanilla-extract/css';
import { vars } from '@/styles';

// Estilos base para las imágenes
export const imageBaseStyles = globalStyle('.editor-content img', {
  display: 'block',
  margin: '1rem auto',
  width: '400px',
  height: 'auto',
  objectFit: 'contain',
  cursor: 'pointer',
});

// Estilos específicos para imágenes
export const imageEditorStyles = globalStyle('.editor-content img.editor-image', {});

// Estilos para imágenes redimensionables
export const imageResizableStyles = globalStyle(
  '.editor-content img.editor-image.resizable-image, .editor-content img.resizable-image, .editor-content img[class*="resizable-image"]',
  {
    maxWidth: 'none !important',
    width: 'auto !important',
    height: 'auto !important',
    border: 'none !important',
    cursor: 'nw-resize !important',
  }
);

// Hover para imágenes redimensionables
export const imageResizableHoverStyles = globalStyle(
  '.editor-content img.editor-image.resizable-image:hover, .editor-content img.resizable-image:hover, .editor-content img[class*="resizable-image"]:hover',
  {
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1) !important',
    transition: 'box-shadow 0.2s ease !important',
  }
);

// Estilos para imágenes seleccionadas
export const imageSelectedStyles = globalStyle('.editor-content img.ProseMirror-selectednode', {
  outline: `3px solid ${vars.editor.iconActiveColor}`,
});

// ESTILOS CORREGIDOS PARA RESIZEIMAGE (usa data-align en lugar de text-align)
export const imageAlignLeftStyles = globalStyle('.editor-content img[data-align="left"]', {
  display: 'block',
  margin: '1rem 1rem 1rem 0',
  float: 'left',
  clear: 'left',
});

export const imageAlignCenterStyles = globalStyle('.editor-content img[data-align="center"]', {
  display: 'block',
  margin: '1rem auto',
  float: 'none',
  clear: 'both',
});

export const imageAlignRightStyles = globalStyle('.editor-content img[data-align="right"]', {
  display: 'block',
  margin: '1rem 0 1rem 1rem',
  float: 'right',
  clear: 'right',
});

// ESTILOS PARA LOS CONTROLES DE RESIZEIMAGE
export const resizeImageControlsStyles = globalStyle('.resize-image', {
  position: 'relative',
});

export const resizeImageButtonStyles = globalStyle('.resize-image-button', {
  position: 'absolute',
  backgroundColor: 'white',
  border: '1px solid #ccc',
  borderRadius: '4px',
  padding: '4px 8px',
  fontSize: '12px',
  cursor: 'pointer',
  zIndex: 1000,
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
});

// ESTILOS ESPECÍFICOS PARA LOS CONTROLES DE RESIZEIMAGE
export const resizeImageToolbarStyles = globalStyle('.resize-image-toolbar', {
  position: 'absolute',
  top: '-40px',
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex !important',
  gap: '2px',
  padding: '4px',
  backgroundColor: 'white',
  border: '1px solid #ddd',
  borderRadius: '4px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  zIndex: 1001,
});

// FORZAR QUE TODOS LOS BOTONES DE ALINEACIÓN SEAN VISIBLES
export const alignButtonStyles = globalStyle('.resize-image-toolbar button', {
  display: 'inline-flex !important',
  alignItems: 'center',
  justifyContent: 'center',
  width: '28px',
  height: '28px',
  padding: '4px',
  border: '1px solid #ccc',
  borderRadius: '3px',
  backgroundColor: 'white',
  cursor: 'pointer',
  fontSize: '12px',
});

// Estilos hover para botones de alineación
export const alignButtonHoverStyles = globalStyle('.resize-image-toolbar button:hover', {
  backgroundColor: '#f5f5f5',
});

// ESTILOS PARA LOS BOTONES DE ALINEACIÓN ESPECÍFICOS
export const alignLeftButtonStyles = globalStyle('.resize-image-toolbar [data-align="left"]', {
  display: 'inline-flex !important',
});

export const alignCenterButtonStyles = globalStyle('.resize-image-toolbar [data-align="center"]', {
  display: 'inline-flex !important',
});

export const alignRightButtonStyles = globalStyle('.resize-image-toolbar [data-align="right"]', {
  display: 'inline-flex !important',
});

// Forzar todos los controles del resize-image
export const forceResizeImageControlsStyles = globalStyle('.resize-image *', {
  display: 'revert !important',
});

export const forceResizeImageButtonsStyles = globalStyle(
  '.resize-image button, .resize-image [role="button"]',
  {
    display: 'inline-flex !important',
    opacity: '1 !important',
    visibility: 'visible',
  }
);
