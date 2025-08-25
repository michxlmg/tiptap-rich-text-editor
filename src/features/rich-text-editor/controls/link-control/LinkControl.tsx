import React, { useState, useCallback, Fragment, useEffect } from 'react';
import { Popover, Transition } from '@headlessui/react';
import { Link as LinkIcon, ExternalLink, Trash2 } from 'lucide-react';
import { Button } from '@/components';
import { validateUrl } from '@/lib';
import { useEditorContext } from '../../context';
import * as styles from './styles/link-control.css';

export const LinkControl: React.FC = () => {
  const { editor } = useEditorContext();
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');

  const isActive = editor?.isActive('link') || false;
  const currentLink = editor?.getAttributes('link').href || '';

  const hasSelection = editor?.view.state.selection && !editor.view.state.selection.empty;
  const selectedText = hasSelection
    ? editor?.view.state.doc.textBetween(
        editor.view.state.selection.from,
        editor.view.state.selection.to
      ) || ''
    : '';

  useEffect(() => {
    if (isActive && currentLink) {
      setUrl(currentLink);
    } else {
      setUrl('');
    }

    if (hasSelection) {
      setText('');
    } else if (isActive && selectedText) {
      setText(selectedText);
    } else {
      setText('');
    }
  }, [isActive, currentLink, hasSelection, selectedText, editor]);

  const handleSetLink = useCallback(
    (close: () => void) => {
      if (!editor || !url.trim()) return;

      const validUrl = validateUrl(url.trim());
      if (!validUrl) {
        alert('La URL introducida no es válida.');
        return;
      }

      if (hasSelection) {
        editor.chain().focus().setLink({ href: validUrl }).run();
      } else if (isActive) {
        editor.chain().focus().extendMarkRange('link').setLink({ href: validUrl }).run();
      } else if (text.trim()) {
        editor.chain().focus().insertContent(text.trim()).run();
        const { from } = editor.view.state.selection;
        editor
          .chain()
          .setTextSelection({ from: from - text.trim().length, to: from })
          .setLink({ href: validUrl })
          .run();
      }

      close();
      setUrl('');
      setText('');
    },
    [editor, url, text, hasSelection, isActive]
  );

  const handleRemoveLink = useCallback(
    (close: () => void) => {
      if (!editor) return;
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      close();
      setUrl('');
      setText('');
    },
    [editor]
  );

  const handleCancel = useCallback((close: () => void) => {
    close();
    setUrl('');
    setText('');
  }, []);

  if (!editor) return null;

  return (
    <Popover>
      {({ close }) => (
        <>
          <Popover.Button
            as={Button}
            data-active-state={isActive ? 'on' : 'off'}
            aria-label="Insertar o editar enlace"
          >
            <LinkIcon size={16} />
          </Popover.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 translate-y-1"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-1"
          >
            <Popover.Panel className={styles.popover}>
              <div className={styles.inputContainer}>
                {hasSelection && (
                  <div className={styles.linkPreview}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.25rem',
                      }}
                    >
                      <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>
                        {isActive ? 'Editando enlace en:' : 'Texto seleccionado:'}
                      </span>
                    </div>
                    <span style={{ fontStyle: 'italic' }}>&ldquo;{selectedText}&rdquo;</span>
                  </div>
                )}

                {!hasSelection && isActive && currentLink && (
                  <div className={styles.linkPreview}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.25rem',
                      }}
                    >
                      <ExternalLink size={14} />
                      <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>Enlace actual:</span>
                    </div>
                    <span>{currentLink}</span>
                  </div>
                )}

                <input
                  className={styles.input}
                  type="url"
                  placeholder="https://ejemplo.com"
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  autoFocus
                />

                {!hasSelection && (
                  <input
                    className={styles.input}
                    type="text"
                    placeholder="Texto del enlace"
                    value={text}
                    onChange={e => setText(e.target.value)}
                  />
                )}

                <div className={styles.buttonGroup}>
                  {isActive && (
                    <button
                      className={styles.removeButton()}
                      onClick={() => handleRemoveLink(close)}
                      type="button"
                    >
                      <Trash2 size={14} style={{ marginRight: '0.25rem' }} />
                      Quitar
                    </button>
                  )}
                  <button
                    className={styles.cancelButton()}
                    onClick={() => handleCancel(close)}
                    type="button"
                  >
                    Cancelar
                  </button>
                  <button
                    className={styles.confirmButton()}
                    onClick={() => handleSetLink(close)}
                    disabled={!url.trim() || (!hasSelection && !text.trim() && !isActive)}
                    type="button"
                  >
                    {hasSelection
                      ? isActive
                        ? 'Actualizar enlace'
                        : 'Agregar enlace'
                      : isActive
                        ? 'Actualizar'
                        : 'Crear enlace'}
                  </button>
                </div>
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
};
