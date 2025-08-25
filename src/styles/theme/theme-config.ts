export interface ThemeConfig {
  darkMode: boolean;
  useSystemPreference: boolean;
}

export const themeConfig: ThemeConfig = {
  darkMode: false,
  useSystemPreference: false,
};

export const getCurrentTheme = (): 'light' | 'dark' => {
  if (themeConfig.useSystemPreference) {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }

  return themeConfig.darkMode ? 'dark' : 'light';
};

export const setThemeConfig = (config: Partial<ThemeConfig>) => {
  Object.assign(themeConfig, config);

  if (typeof window !== 'undefined') {
    applyTheme();
  }
};

export const applyTheme = () => {
  if (typeof window === 'undefined') return;

  const currentTheme = getCurrentTheme();
  const root = document.documentElement;

  root.classList.remove('light-theme', 'dark-theme');

  if (currentTheme === 'dark') {
    root.classList.add('dark-theme');
  } else {
    root.classList.add('light-theme');
  }

  root.setAttribute('data-theme', currentTheme);
};
