import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components';
import { useTheme } from '@/styles';
import type { ThemeToggleButtonProps } from '../types';

export const ThemeToggleButton: React.FC<ThemeToggleButtonProps> = ({ enabled = true }) => {
  const { currentTheme, toggleTheme } = useTheme();

  if (!enabled) {
    return null;
  }

  return (
    <Button
      onClick={toggleTheme}
      aria-label={`Cambiar a modo ${currentTheme === 'dark' ? 'claro' : 'oscuro'}`}
      title={`Cambiar a modo ${currentTheme === 'dark' ? 'claro' : 'oscuro'}`}
    >
      {currentTheme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </Button>
  );
};
