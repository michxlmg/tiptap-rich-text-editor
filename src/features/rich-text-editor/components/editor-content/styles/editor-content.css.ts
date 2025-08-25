import { style, globalStyle } from '@vanilla-extract/css';
import { vars } from '@/styles';
import { scrollable } from '@/styles';
import '@/styles';

export const editorContentCss = style([
  scrollable,
  {
    minHeight: '200px',
    maxHeight: '600px',
    outline: 'none',
    padding: '1rem 3rem',
    border: '2px solid transparent',
    borderRadius: '10px',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    overflowX: 'auto',
    overflowY: 'auto',
    wordWrap: 'break-word',
    lineHeight: 1.6,
    fontSize: '1rem',
  },
]);

globalStyle(`${editorContentCss} *`, {
  boxSizing: 'border-box',
});

globalStyle(`${editorContentCss} .ProseMirror`, {
  outline: 'none !important',
  border: 'none !important',
  boxShadow: 'none !important',
  padding: '0 !important',
  margin: '0 !important',
  overflowWrap: 'break-word',
  wordWrap: 'break-word',
  wordBreak: 'break-word',
  whiteSpace: 'pre-wrap',
  maxWidth: '100%',
});

globalStyle(`${editorContentCss} .ProseMirror:focus`, {
  outline: 'none !important',
  border: 'none !important',
  boxShadow: 'none !important',
});

globalStyle(`${editorContentCss} .tiptap`, {
  outline: 'none !important',
  border: 'none !important',
  boxShadow: 'none !important',
  padding: '0 !important',
  margin: '0 !important',
  overflowWrap: 'break-word',
  wordWrap: 'break-word',
  wordBreak: 'break-word',
  whiteSpace: 'pre-wrap',
  maxWidth: '100%',
});

globalStyle(`${editorContentCss} .tiptap:focus`, {
  outline: 'none !important',
  border: 'none !important',
  boxShadow: 'none !important',
});

globalStyle(`${editorContentCss}:focus-within`, {
  border: `2px solid ${vars.editor.iconActiveColor}`,
  boxShadow: `0 0 0 1px ${vars.editor.iconActiveColor}20`,
});

globalStyle(`${editorContentCss} svg`, {
  display: 'inline-block',
  verticalAlign: 'middle',
  height: '1em',
});
