import { useState, useRef, useEffect, type FC } from 'react';
import { Table } from 'lucide-react';
import { Button } from '@/components';
import { useEditorContext } from '../../context';
import * as styles from './styles/table-menu.css';

const MAX_GRID_SIZE = 10;

export const TableMenu: FC = () => {
  const { editor } = useEditorContext();
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredCell, setHoveredCell] = useState({ row: -1, col: -1 });
  const popoverRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!editor) return null;

  const handleCellClick = (rows: number, cols: number) => {
    editor.chain().focus().insertTable({ rows, cols, withHeaderRow: true }).run();
    setIsOpen(false);
  };

  return (
    <div style={{ position: 'relative' }}>
      <Button
        ref={triggerRef}
        onClick={() => setIsOpen(prev => !prev)}
        data-active-state={isOpen || editor.isActive('table')}
        aria-label="Insertar tabla"
      >
        <Table size={16} />
      </Button>
      {isOpen && (
        <div ref={popoverRef} className={styles.popover}>
          <div className={styles.grid}>
            {Array.from({ length: MAX_GRID_SIZE * MAX_GRID_SIZE }).map((_, index) => {
              const row = Math.floor(index / MAX_GRID_SIZE);
              const col = index % MAX_GRID_SIZE;
              const isHovered = row <= hoveredCell.row && col <= hoveredCell.col;
              return (
                <div
                  key={index}
                  className={`${styles.cell} ${isHovered ? styles.cellHovered : ''}`}
                  onMouseEnter={() => setHoveredCell({ row, col })}
                  onClick={() => handleCellClick(row + 1, col + 1)}
                />
              );
            })}
          </div>
          <div className={styles.dimensionIndicator}>
            {hoveredCell.row !== -1
              ? `${hoveredCell.row + 1} × ${hoveredCell.col + 1}`
              : 'Selecciona tamaño'}
          </div>
        </div>
      )}
    </div>
  );
};
