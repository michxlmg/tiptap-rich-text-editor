import { useState, useEffect, useCallback } from 'react';
import {
  themeConfig,
  getCurrentTheme,
  setThemeConfig,
  applyTheme,
  type ThemeConfig,
} from '../styles/theme/theme-config';

export const useTheme = () => {
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>(() => getCurrentTheme());
  const [config, setConfig] = useState<ThemeConfig>({ ...themeConfig });

  useEffect(() => {
    applyTheme();
    setCurrentTheme(getCurrentTheme());
  }, [config]);

  useEffect(() => {
    if (!config.useSystemPreference) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = () => {
      setCurrentTheme(getCurrentTheme());
      applyTheme();
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [config.useSystemPreference]);

  const enableDarkMode = useCallback(() => {
    const newConfig = { darkMode: true, useSystemPreference: false };
    setThemeConfig(newConfig);
    setConfig(newConfig);
  }, []);

  const enableLightMode = useCallback(() => {
    const newConfig = { darkMode: false, useSystemPreference: false };
    setThemeConfig(newConfig);
    setConfig(newConfig);
  }, []);

  const toggleTheme = useCallback(() => {
    if (currentTheme === 'light') {
      enableDarkMode();
    } else {
      enableLightMode();
    }
  }, [currentTheme, enableDarkMode, enableLightMode]);

  const useSystemPreference = useCallback(() => {
    const newConfig = { useSystemPreference: true, darkMode: false };
    setThemeConfig(newConfig);
    setConfig(newConfig);
  }, []);

  const setManualTheme = useCallback((darkMode: boolean) => {
    const newConfig = { darkMode, useSystemPreference: false };
    setThemeConfig(newConfig);
    setConfig(newConfig);
  }, []);

  return {
    currentTheme,
    isDark: currentTheme === 'dark',
    isLight: currentTheme === 'light',
    config,

    enableDarkMode,
    enableLightMode,
    toggleTheme,
    useSystemPreference,
    setManualTheme,
  };
};
