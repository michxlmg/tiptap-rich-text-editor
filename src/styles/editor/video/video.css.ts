import { globalStyle } from '@vanilla-extract/css';
import { vars } from '@/styles';

// Videos de YouTube
export const youtubeVideoStyles = globalStyle('.editor-content iframe.youtube-video', {
  display: 'block',
  margin: '1rem auto',
  border: 'none',
  width: '560px !important',
  height: '315px !important',
  maxWidth: '100%',
  cursor: 'default',
});

// Hover para videos de YouTube
export const youtubeVideoHoverStyles = globalStyle('.editor-content iframe.youtube-video:hover', {
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  transition: 'box-shadow 0.2s ease',
});

// Estilos para iframes seleccionados
export const iframeSelectedStyles = globalStyle('.editor-content iframe.ProseMirror-selectednode', {
  outline: `3px solid ${vars.editor.iconActiveColor}`,
});
