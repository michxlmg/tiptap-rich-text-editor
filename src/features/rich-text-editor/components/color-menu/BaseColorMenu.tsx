import { type FC, Fragment } from 'react';
import { Popover, Transition } from '@headlessui/react';
import { HexColorPicker } from 'react-colorful';
import { Button } from '@/components';
import { colorMenuStyles as styles } from '../../menus';
import { useColorMenu, TEXT_COLORS, HIGHLIGHT_COLORS } from '../../hooks';
import type { BaseColorMenuProps, ColorSwatchProps, MenuContentProps } from './types';

const ColorSwatch: FC<ColorSwatchProps> = ({ color, active, onClick }) => (
  <button
    type="button"
    className={styles.colorSwatch({ active })}
    style={{ backgroundColor: color }}
    onClick={() => onClick(color)}
    title={color}
  />
);

export const BaseColorMenu: FC<BaseColorMenuProps> = ({ type, icon, ariaLabel, defaultColor }) => {
  const {
    previewColor,
    setPreviewColor,
    activeTab,
    setActiveTab,
    applyColor,
    resetColor,
    isActive,
    editor,
  } = useColorMenu({ type, defaultColor });

  if (!editor) return null;

  const colors = type === 'text' ? TEXT_COLORS : HIGHLIGHT_COLORS;
  const sectionTitle = type === 'text' ? 'Colores predefinidos' : 'Colores de resaltado';

  return (
    <Popover style={{ position: 'relative' }}>
      {({ open, close }) => (
        <>
          <Popover.Button as={Button} aria-label={ariaLabel} data-active-state={open || isActive}>
            {icon}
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
              <MenuContent
                previewColor={previewColor}
                onColorSelect={setPreviewColor}
                onApply={() => applyColor(close)}
                onReset={() => resetColor(close)}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                colors={colors}
                sectionTitle={sectionTitle}
              />
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
};

const MenuContent: FC<MenuContentProps> = ({
  previewColor,
  onColorSelect,
  onApply,
  onReset,
  activeTab,
  setActiveTab,
  colors,
  sectionTitle,
}) => {
  return (
    <>
      <div className={styles.tabsContainer}>
        <button
          className={styles.tabButton({ active: activeTab === 'swatches' })}
          onClick={() => setActiveTab('swatches')}
        >
          Colores
        </button>
        <button
          className={styles.tabButton({ active: activeTab === 'custom' })}
          onClick={() => setActiveTab('custom')}
        >
          Personalizado
        </button>
      </div>

      <div style={{ padding: '0 0.5rem' }}>
        {activeTab === 'swatches' && (
          <>
            <div className={styles.sectionTitle}>{sectionTitle}</div>
            <div className={styles.swatchGrid}>
              {colors.DEFAULT.map(color => (
                <ColorSwatch
                  key={color}
                  color={color}
                  active={previewColor.toLowerCase() === color.toLowerCase()}
                  onClick={onColorSelect}
                />
              ))}
            </div>
            <div className={styles.sectionTitle}>Más colores</div>
            <div className={styles.swatchGrid}>
              {colors.MORE.map(color => (
                <ColorSwatch
                  key={color}
                  color={color}
                  active={previewColor.toLowerCase() === color.toLowerCase()}
                  onClick={onColorSelect}
                />
              ))}
            </div>
          </>
        )}

        {activeTab === 'custom' && (
          <div className={styles.customPickerContainer}>
            <HexColorPicker
              color={previewColor}
              onChange={onColorSelect}
              style={{ width: '100%' }}
            />
            <div className={styles.hexInputContainer}>
              <div
                className={styles.colorSwatch({ active: false })}
                style={{ backgroundColor: previewColor }}
              />
              <input
                className={styles.hexInput}
                value={previewColor}
                onChange={e => onColorSelect(e.target.value)}
              />
            </div>
          </div>
        )}
      </div>

      <div className={styles.actionsContainer}>
        <Button variant="ghost" onClick={onReset}>
          Restablecer
        </Button>
        <Button onClick={onApply}>Aplicar</Button>
      </div>
    </>
  );
};
