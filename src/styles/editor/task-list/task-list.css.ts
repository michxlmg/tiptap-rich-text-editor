import { globalStyle } from '@vanilla-extract/css';

// Estilos para listas de tareas
export const taskListStyles = globalStyle('.editor-content ul[data-type="taskList"]', {
  listStyle: 'none',
  padding: 0,
  margin: 0,
  marginBottom: '1rem',
});

// Estilos para elementos de lista de tareas
export const taskListItemStyles = globalStyle('.editor-content ul[data-type="taskList"] > li', {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.75rem',
  marginBottom: '0.5rem',
  lineHeight: 1.6,
  position: 'relative',
  listStyle: 'none',
  padding: 0,
});

// Label contenedor del checkbox
export const taskListLabelStyles = globalStyle(
  '.editor-content ul[data-type="taskList"] > li > label',
  {
    flex: '0 0 auto',
    display: 'block',
    width: '1.25rem',
    height: '1.5rem',
    cursor: 'pointer',
    position: 'relative',
    margin: '0',
    padding: '0',
  }
);

// Checkbox específico
export const taskListCheckboxStyles = globalStyle(
  '.editor-content ul[data-type="taskList"] > li > label > input[type="checkbox"]',
  {
    position: 'absolute',
    top: '0.2rem',
    left: '0',
    margin: '0',
    padding: '0',
    width: '1rem',
    height: '1rem',
    cursor: 'pointer',
    display: 'block',
  }
);

// Ocultar span del checkbox
export const taskListCheckboxSpanStyles = globalStyle(
  '.editor-content ul[data-type="taskList"] > li > label > span',
  {
    display: 'none',
  }
);

// Contenedor del texto
export const taskListTextContainerStyles = globalStyle(
  '.editor-content ul[data-type="taskList"] > li > div',
  {
    flex: '1 1 0%',
    minWidth: '0',
    position: 'static',
    display: 'block',
    margin: '0',
    padding: '0',
  }
);

// Párrafos dentro del contenedor
export const taskListParagraphStyles = globalStyle(
  '.editor-content ul[data-type="taskList"] > li > div > p',
  {
    margin: '0',
    padding: '0',
    lineHeight: 1.6,
  }
);

// Estilos para tareas completadas
export const taskListCompletedStyles = globalStyle(
  '.editor-content ul[data-type="taskList"] > li[data-checked="true"] > div',
  {
    textDecoration: 'line-through',
    opacity: 0.65,
    color: 'var(--text-muted, #6b7280)',
  }
);

// Hover para elementos de lista
export const taskListHoverStyles = globalStyle(
  '.editor-content ul[data-type="taskList"] > li:hover',
  {
    backgroundColor: 'var(--hover-bg, rgba(0, 0, 0, 0.02))',
    borderRadius: '0.375rem',
    transform: 'translateX(0)',
  }
);

// Focus para labels
export const taskListFocusStyles = globalStyle(
  '.editor-content ul[data-type="taskList"] > li > label:focus-within',
  {
    outline: '2px solid var(--focus-color, #3b82f6)',
    outlineOffset: '2px',
    borderRadius: '0.25rem',
  }
);

// Transiciones para contenedor de texto
export const taskListTransitionStyles = globalStyle(
  '.editor-content ul[data-type="taskList"] > li > div',
  {
    transition: 'opacity 0.2s ease, text-decoration 0.2s ease',
  }
);

// Listas anidadas
export const taskListNestedStyles = globalStyle(
  '.editor-content ul[data-type="taskList"] ul[data-type="taskList"]',
  {
    marginTop: '0.5rem',
    marginLeft: '1.5rem',
    borderLeft: '2px solid var(--border-color, #e5e7eb)',
    paddingLeft: '1rem',
  }
);
