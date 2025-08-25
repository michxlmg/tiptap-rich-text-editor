/**
 * @fileoverview Configuración personalizable del editor de texto enriquecido
 *
 * Este archivo define la interfaz TypeScript que permite a los usuarios
 * personalizar solo colores y modo oscuro del editor.
 */
export interface EditorConfig {
  // Configuración del tema
  theme: {
    // Habilitar/deshabilitar modo oscuro
    darkMode: boolean;
    // Habilitar/deshabilitar preferencia del sistema
    useSystemPreference: boolean;
    // Colores personalizables
    colors: {
      light: {
        background: string;
        textPrimary: string;
        textSecondary: string;
        toolbarBackground: string;
        border: string;
        buttonHoverBackground: string;
        buttonActiveBackground: string;
        buttonActiveText: string;
        iconColor: string;
        iconActiveColor: string;
        shadow: string;
        focusRing: string;
        scrollThumb: string;
      };
      dark: {
        background: string;
        textPrimary: string;
        textSecondary: string;
        toolbarBackground: string;
        border: string;
        buttonHoverBackground: string;
        buttonActiveBackground: string;
        buttonActiveText: string;
        iconColor: string;
        iconActiveColor: string;
        shadow: string;
        focusRing: string;
        scrollThumb: string;
      };
    };
  };
}

// Configuración por defecto
export const defaultEditorConfig: EditorConfig = {
  theme: {
    darkMode: false,
    useSystemPreference: true,
    colors: {
      light: {
        background: '#ffffff',
        textPrimary: '#111827',
        textSecondary: '#111827',
        toolbarBackground: '#ffffff',
        border: '#D8DADF',
        buttonHoverBackground: '#F3F4F6',
        buttonActiveBackground: '#0F16240D',
        buttonActiveText: '#111827',
        iconColor: '#4A4F59',
        iconActiveColor: '#2563EB',
        shadow:
          '0 0 0 1px rgba(209, 217, 224, 0.502), 0 6px 12px -3px rgba(37, 41, 46, 0.039), 0 6px 18px 0 rgba(37, 41, 46, 0.122)',
        focusRing: '0 0 0 3px rgba(59, 130, 246, 0.5)',
        scrollThumb: '#BFC3CA',
      },
      dark: {
        background: '#1A2029',
        textPrimary: '#F7FAFC',
        textSecondary: '#E2E8F0',
        toolbarBackground: '#2D3748',
        border: '#4A5568',
        buttonHoverBackground: '#4A5568',
        buttonActiveBackground: '#3182CE',
        buttonActiveText: '#F7FAFC',
        iconColor: '#A0AEC0',
        iconActiveColor: '#63B3ED',
        shadow:
          '0 0 0 1px rgba(74, 85, 104, 0.502), 0 6px 12px -3px rgba(0, 0, 0, 0.5), 0 6px 18px 0 rgba(0, 0, 0, 0.5)',
        focusRing: '0 0 0 3px rgba(99, 179, 237, 0.5)',
        scrollThumb: '#4A5568',
      },
    },
  },
};
