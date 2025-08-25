import { globalStyle } from '@vanilla-extract/css';

// Estilos para bloques de código
export const codeBlockStyles = globalStyle('.editor-content pre.hljs', {
  fontFamily: 'monospace',
  padding: '1rem !important',
  overflowX: 'auto',
  margin: '1rem 0 !important',
  fontSize: '0.875rem',
  lineHeight: 1.5,
  backgroundColor: '#F6F8FA !important',
  border: '1px solid #E1E4E8 !important',
});

// Modo oscuro para bloques de código
export const codeBlockDarkStyles = globalStyle(':root.dark-theme .editor-content pre.hljs', {
  backgroundColor: '#1A2029 !important',
  border: '1px solid #3A4553 !important',
});

// Estilos de prueba para verificar el tema
export const testThemeStyles = globalStyle(':root.dark-theme', {
  backgroundColor: '#1a1a1a !important',
  color: '#ffffff !important',
});

export const testThemeStylesLight = globalStyle(':root.light-theme', {
  backgroundColor: '#ffffff !important',
  color: '#000000 !important',
});

// COLORES DE SINTAXIS - MODO CLARO
export const syntaxKeywordLight = globalStyle('.editor-content .hljs-keyword', {
  color: '#d73a49',
  fontWeight: 'bold',
});

export const syntaxStringLight = globalStyle('.editor-content .hljs-string', {
  color: '#032f62',
});

export const syntaxCommentLight = globalStyle('.editor-content .hljs-comment', {
  color: '#6a737d',
  fontStyle: 'italic',
});

export const syntaxNumberLight = globalStyle('.editor-content .hljs-number', {
  color: '#005cc5',
});

export const syntaxFunctionLight = globalStyle('.editor-content .hljs-function', {
  color: '#6f42c1',
});

export const syntaxVariableLight = globalStyle('.editor-content .hljs-variable', {
  color: '#e36209',
});

export const syntaxAttrLight = globalStyle('.editor-content .hljs-attr', {
  color: '#005cc5',
});

export const syntaxTitleLight = globalStyle('.editor-content .hljs-title', {
  color: '#6f42c1',
  fontWeight: 'bold',
});

export const syntaxTagLight = globalStyle('.editor-content .hljs-tag', {
  color: '#22863a',
});

export const syntaxNameLight = globalStyle('.editor-content .hljs-name', {
  color: '#22863a',
});

export const syntaxBuiltInLight = globalStyle('.editor-content .hljs-built_in', {
  color: '#005cc5',
});

// COLORES DE SINTAXIS - MODO OSCURO
export const syntaxKeywordDark = globalStyle(':root.dark-theme .editor-content .hljs-keyword', {
  color: '#ff7b72',
  fontWeight: 'bold',
});

export const syntaxStringDark = globalStyle(':root.dark-theme .editor-content .hljs-string', {
  color: '#a5c261',
});

export const syntaxCommentDark = globalStyle(':root.dark-theme .editor-content .hljs-comment', {
  color: '#8b949e',
  fontStyle: 'italic',
});

export const syntaxNumberDark = globalStyle(':root.dark-theme .editor-content .hljs-number', {
  color: '#79c0ff',
});

export const syntaxFunctionDark = globalStyle(':root.dark-theme .editor-content .hljs-function', {
  color: '#d2a8ff',
});

export const syntaxVariableDark = globalStyle(':root.dark-theme .editor-content .hljs-variable', {
  color: '#ffa657',
});

export const syntaxAttrDark = globalStyle(':root.dark-theme .editor-content .hljs-attr', {
  color: '#79c0ff',
});

export const syntaxTitleDark = globalStyle(':root.dark-theme .editor-content .hljs-title', {
  color: '#d2a8ff',
  fontWeight: 'bold',
});

export const syntaxTagDark = globalStyle(':root.dark-theme .editor-content .hljs-tag', {
  color: '#7ee787',
});

export const syntaxNameDark = globalStyle(':root.dark-theme .editor-content .hljs-name', {
  color: '#7ee787',
});

export const syntaxBuiltInDark = globalStyle(':root.dark-theme .editor-content .hljs-built_in', {
  color: '#79c0ff',
});

// Estilos para código inline
export const inlineCodeStyles = globalStyle('.editor-content code', {
  overflowWrap: 'break-word',
  wordWrap: 'break-word',
  whiteSpace: 'pre-wrap',
});
