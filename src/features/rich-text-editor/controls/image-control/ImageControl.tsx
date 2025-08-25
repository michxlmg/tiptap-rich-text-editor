import React, { useState, useCallback, Fragment } from 'react';
import { Popover, Transition } from '@headlessui/react';
import { Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/';
import { validateImageUrl } from '@/lib';
import { handleImageUpload } from '@/lib';
import { popover, tabsContainer, tabButton, input } from './styles/image-control.css';
import { useEditorContext } from '../../context';

export const ImageControl: React.FC = () => {
  const { editor } = useEditorContext();
  const [activeTab, setActiveTab] = useState<'url' | 'upload'>('url');
  const [url, setUrl] = useState('');

  const handleInsertFromUrl = useCallback(
    async (close: () => void) => {
      if (!editor || !url) return;
      const isValid = await validateImageUrl(url);
      if (isValid) {
        editor
          .chain()
          .focus()
          .setImage({
            src: url,
            width: 400,
          })
          .run();
        close();
        setUrl('');
      } else {
        alert('La URL de la imagen no es válida o no se pudo cargar.');
      }
    },
    [editor, url]
  );

  const handleFileChange = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>, close: () => void) => {
      if (!editor || !event.target.files?.length) return;
      const file = event.target.files[0];
      const uploadedUrl = await handleImageUpload(file);
      if (uploadedUrl) {
        editor
          .chain()
          .focus()
          .setImage({
            src: uploadedUrl,
            width: 400,
          })
          .run();
        close();
      }
    },
    [editor]
  );

  if (!editor) return null;

  return (
    <Popover>
      {({ open, close }) => (
        <>
          <Popover.Button as={Button} data-active-state={open} aria-label="Insertar imagen">
            <ImageIcon size={16} />
          </Popover.Button>
          <Transition as={Fragment}>
            <Popover.Panel className={popover}>
              <div className={tabsContainer}>
                <button
                  className={tabButton({ active: activeTab === 'url' })}
                  onClick={() => setActiveTab('url')}
                >
                  URL
                </button>
                <button
                  className={tabButton({ active: activeTab === 'upload' })}
                  onClick={() => setActiveTab('upload')}
                >
                  Subir
                </button>
              </div>
              {activeTab === 'url' && (
                <div style={{ padding: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                  <input
                    className={input}
                    type="url"
                    placeholder="Pega la URL de la imagen"
                    value={url}
                    onChange={e => setUrl(e.target.value)}
                  />
                  <Button onClick={() => handleInsertFromUrl(close)}>Insertar</Button>
                </div>
              )}
              {activeTab === 'upload' && (
                <div style={{ padding: '0.5rem' }}>
                  <input type="file" accept="image/*" onChange={e => handleFileChange(e, close)} />
                </div>
              )}
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
};
