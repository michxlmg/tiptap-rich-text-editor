import { useState, useCallback } from 'react';
import { useEditorContext } from '../../context';

interface UseColorMenuProps {
  type: 'text' | 'highlight';
  defaultColor?: string;
}

export const useColorMenu = ({ type, defaultColor }: UseColorMenuProps) => {
  const { editor } = useEditorContext();

  const getCurrentColor = () => {
    if (!editor) return defaultColor || (type === 'text' ? '#000000' : '#FDFD96');

    return type === 'text'
      ? editor.getAttributes('textStyle').color || '#000000'
      : editor.getAttributes('highlight').color || '#FDFD96';
  };

  const [previewColor, setPreviewColor] = useState(getCurrentColor());
  const [activeTab, setActiveTab] = useState<'swatches' | 'custom'>('swatches');

  const applyColor = useCallback(
    (close: () => void) => {
      if (!previewColor || !editor) return;

      if (type === 'text') {
        editor.chain().focus().setColor(previewColor).run();
      } else {
        editor.chain().focus().toggleMark('highlight', { color: previewColor }).run();
      }

      close();
    },
    [previewColor, editor, type]
  );

  const resetColor = useCallback(
    (close: () => void) => {
      if (!editor) return;

      if (type === 'text') {
        editor.chain().focus().unsetColor().run();
      } else {
        editor.chain().focus().unsetMark('highlight').run();
      }

      close();
    },
    [editor, type]
  );

  const isActive = () => {
    if (!editor) return false;
    return type === 'text' ? editor.isActive('textStyle') : editor.isActive('highlight');
  };

  return {
    previewColor,
    setPreviewColor,
    activeTab,
    setActiveTab,
    applyColor,
    resetColor,
    isActive: isActive(),
    editor,
  };
};

// Constantes de colores compartidas
export const TEXT_COLORS = {
  DEFAULT: [
    '#B12318',
    '#EB3323',
    '#F6C143',
    '#FFFE55',
    '#A0CD63',
    '#4FAD5B',
    '#4CAFEA',
    '#2D70BA',
    '#68389B',
  ],
  MORE: [
    '#FFFFFF',
    '#000000',
    '#3B74EC',
    '#45A2EF',
    '#529867',
    '#CD4A3F',
    '#EA8D40',
    '#EEC543',
    '#8E45D0',
    '#F2F2F2',
    '#7F7F7F',
    '#CBDCFC',
    '#E8F6FE',
    '#EDFAF2',
    '#FCEAE9',
    '#FDF3EC',
    '#FEF9E5',
    '#FAECFE',
    '#EEEEEE',
    '#595959',
    '#CEEBFD',
    '#DDE9FE',
    '#CBE9D7',
    '#F7CBC9',
    '#FADDC7',
    '#FDEEB5',
    '#EBCAFC',
    '#BFBFBF',
    '#3F3F3F',
    '#A0BEFA',
    '#A7DCFC',
    '#A6D5B8',
    '#F2A19C',
    '#F5BC8C',
    '#FBE281',
    '#CB94F9',
    '#A5A5A5',
    '#262626',
    '#2452B2',
    '#3473A1',
    '#417A53',
    '#922B22',
    '#AD642A',
    '#9E8329',
    '#57297D',
    '#939393',
    '#0D0D0D',
    '#15316A',
    '#1C415A',
    '#284D34',
    '#511712',
    '#573213',
    '#635217',
    '#36194E',
  ],
};

export const HIGHLIGHT_COLORS = {
  DEFAULT: [
    '#FDFD96',
    '#FFB3BA',
    '#BAFFC9',
    '#BAE1FF',
    '#FFFFBA',
    '#FFDFBA',
    '#E0BBE4',
    '#FFC9DE',
    '#C7CEEA',
  ],
  MORE: [
    '#FFFFFF',
    '#F0F0F0',
    '#E0E0E0',
    '#D0D0D0',
    '#C0C0C0',
    '#B0B0B0',
    '#A0A0A0',
    '#909090',
    '#808080',
    '#FFF2CC',
    '#FFE599',
    '#FFD966',
    '#F1C232',
    '#E69138',
    '#FF9900',
    '#FF6D01',
    '#E06666',
    '#CC0000',
    '#D5E8D4',
    '#B5D7A8',
    '#93C47D',
    '#6AA84F',
    '#38761D',
    '#27AE60',
    '#16A085',
    '#1ABC9C',
    '#48C9B0',
    '#DAE8FC',
    '#B6D7FF',
    '#9FC5E8',
    '#6FA8DC',
    '#3D85C6',
    '#0B5394',
    '#1155CC',
    '#4285F4',
    '#5DADE2',
    '#E1D5E7',
    '#C27BA0',
    '#A64D79',
    '#8E44AD',
    '#7B68EE',
    '#9966CC',
    '#BA55D3',
    '#DDA0DD',
    '#F8BBD9',
    '#F4CCCC',
    '#EA9999',
    '#E06666',
    '#CC0000',
    '#990000',
    '#660000',
    '#B45F06',
    '#E69138',
    '#F1C232',
  ],
};
