/**
 * @fileoverview Hook React para personalizar la configuración del editor
 *
 * Este hook permite a los usuarios cambiar dinámicamente:
 * - Modo oscuro/claro
 * - Colores personalizados
 */
import { useState } from 'react';
import type { EditorConfig } from '../config/editor-config';
import { defaultEditorConfig } from '../config/editor-config';

export const useEditorConfig = (userConfig?: Partial<EditorConfig>) => {
  const [config, setConfig] = useState<EditorConfig>(() => {
    // Combinar configuración por defecto con la configuración del usuario
    return {
      ...defaultEditorConfig,
      ...userConfig,
      theme: {
        ...defaultEditorConfig.theme,
        ...userConfig?.theme,
        colors: {
          light: {
            ...defaultEditorConfig.theme.colors.light,
            ...userConfig?.theme?.colors?.light,
          },
          dark: {
            ...defaultEditorConfig.theme.colors.dark,
            ...userConfig?.theme?.colors?.dark,
          },
        },
      },
    };
  });

  // Función para actualizar la configuración
  const updateConfig = (newConfig: Partial<EditorConfig>) => {
    setConfig(prev => ({
      ...prev,
      ...newConfig,
      theme: {
        ...prev.theme,
        ...newConfig.theme,
        colors: {
          light: {
            ...prev.theme.colors.light,
            ...newConfig.theme?.colors?.light,
          },
          dark: {
            ...prev.theme.colors.dark,
            ...newConfig.theme?.colors?.dark,
          },
        },
      },
    }));
  };

  // Función para habilitar/deshabilitar modo oscuro
  const setDarkMode = (enabled: boolean) => {
    updateConfig({
      theme: {
        ...config.theme,
        darkMode: enabled,
      },
    });
  };

  // Función para personalizar colores
  const setColors = (
    theme: 'light' | 'dark',
    colors: Partial<EditorConfig['theme']['colors']['light']>
  ) => {
    updateConfig({
      theme: {
        ...config.theme,
        colors: {
          ...config.theme.colors,
          [theme]: {
            ...config.theme.colors[theme],
            ...colors,
          },
        },
      },
    });
  };

  return {
    config,
    updateConfig,
    setDarkMode,
    setColors,
    // Getters útiles
    isDarkMode: config.theme.darkMode,
    getColor: (theme: 'light' | 'dark', color: keyof EditorConfig['theme']['colors']['light']) =>
      config.theme.colors[theme][color],
  };
};
