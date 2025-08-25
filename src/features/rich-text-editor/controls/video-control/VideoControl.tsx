import React, { useState, useCallback, Fragment } from 'react';
import { Popover, Transition } from '@headlessui/react';
import { Video as VideoIcon, Play, Youtube } from 'lucide-react';
import { Button } from '@/components';
import { validateYouTubeUrl, convertToYouTubeEmbedUrl, extractYouTubeVideoId } from '@/lib';
import { useEditorContext } from '../../context';
import * as styles from './styles/video-control.css';

export const VideoControl: React.FC = () => {
  const { editor } = useEditorContext();
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleInsertVideo = useCallback(
    async (close: () => void) => {
      if (!editor || !url.trim()) {
        setError('Por favor ingresa una URL válida');
        return;
      }

      if (!validateYouTubeUrl(url.trim())) {
        setError('Por favor ingresa una URL válida de YouTube');
        return;
      }

      const embedUrl = convertToYouTubeEmbedUrl(url.trim());
      if (!embedUrl) {
        setError('No se pudo procesar la URL de YouTube');
        return;
      }

      editor.commands.setYoutubeVideo({
        src: embedUrl,
        width: 560,
        height: 315,
      });

      close();
      setUrl('');
      setError('');
    },
    [editor, url]
  );

  const handleCancel = useCallback((close: () => void) => {
    close();
    setUrl('');
    setError('');
  }, []);

  const handleUrlChange = useCallback((newUrl: string) => {
    setUrl(newUrl);
    setError('');
  }, []);

  const videoId = url ? extractYouTubeVideoId(url) : null;
  const thumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` : null;

  if (!editor) return null;

  return (
    <Popover>
      {({ close }) => (
        <>
          <Popover.Button
            as={Button}
            aria-label="Insertar video de YouTube"
            data-active-state="off"
          >
            <VideoIcon size={16} />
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
                <div style={{ marginBottom: '0.5rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.5rem',
                    }}
                  >
                    <Youtube size={16} color="#FF0000" />
                    <span
                      style={{
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      Insertar Video de YouTube
                    </span>
                  </div>
                  <p className={styles.helpText}>Pega el enlace de un video de YouTube aquí</p>
                </div>

                {thumbnailUrl && validateYouTubeUrl(url) && (
                  <div className={styles.videoPreview}>
                    <div className={styles.previewThumbnail}>
                      <img
                        src={thumbnailUrl}
                        alt="Video thumbnail"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          borderRadius: '0.25rem',
                        }}
                        onError={e => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                          backgroundColor: 'rgba(0,0,0,0.7)',
                          borderRadius: '50%',
                          padding: '0.5rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Play size={20} className={styles.playIcon} />
                      </div>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                      Video ID: {videoId}
                    </div>
                  </div>
                )}

                <input
                  className={styles.input}
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={url}
                  onChange={e => handleUrlChange(e.target.value)}
                  autoFocus
                />

                {error && <div className={styles.errorText}>{error}</div>}

                <div className={styles.helpText}>
                  Formatos soportados: youtube.com/watch, youtu.be, youtube.com/embed
                </div>

                <div className={styles.buttonGroup}>
                  <button
                    className={styles.cancelButton()}
                    onClick={() => handleCancel(close)}
                    type="button"
                  >
                    Cancelar
                  </button>
                  <button
                    className={styles.confirmButton()}
                    onClick={() => handleInsertVideo(close)}
                    disabled={!url.trim() || !validateYouTubeUrl(url.trim())}
                    type="button"
                  >
                    Insertar Video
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
