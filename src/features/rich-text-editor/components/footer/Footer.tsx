import React from 'react';
import { Button } from '@/components';
import { useEditorContext } from '../../context';
import { footer, footerStats, footerActions } from './styles/footer.css';
import type { FooterProps } from './types/footer.types';

export const Footer: React.FC<FooterProps> = ({
  showWordCount = true,
  showPreview = true,
  onPreview,
  className,
}) => {
  const { editor, isPreviewMode, togglePreviewMode } = useEditorContext();

  const getWordCount = () => {
    if (!editor) return 0;
    const text = editor.getText();
    return text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  };

  const getCharacterCount = () => {
    if (!editor) return 0;
    return editor.getText().length;
  };

  const handlePreviewClick = () => {
    if (onPreview) {
      onPreview(editor?.getHTML() || '');
    } else {
      togglePreviewMode();
    }
  };

  return (
    <div className={`${footer} ${className || ''}`}>
      {showWordCount && (
        <div className={footerStats}>
          <span>{getWordCount()} palabras</span>
          <span>•</span>
          <span>{getCharacterCount()} caracteres</span>
        </div>
      )}

      <div className={footerActions}>
        {showPreview && (
          <Button
            variant="ghost"
            onClick={handlePreviewClick}
            aria-label={isPreviewMode ? 'Volver al editor' : 'Vista previa del contenido'}
          >
            {isPreviewMode ? 'Editar' : 'Previsualizar'}
          </Button>
        )}
      </div>
    </div>
  );
};
