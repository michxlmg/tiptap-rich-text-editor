# Rich Text Editor — Librería NPM personalizable (React + Tiptap)

## 🎯 ¿Qué es?

Editor de texto enriquecido (WYSIWYG) construido con **React + TypeScript + Tiptap**, orientado a proyectos que necesitan un editor **listo para producción** con **personalización de colores y modo oscuro** alineada al branding.

## ✨ Características

- 📝 **Editor completo**: negritas, listas, encabezados, enlaces, tablas, código, etc.
- 🎨 **Personalización visual** de colores (claro/oscuro)
- 🌗 **Modo claro/oscuro** configurable y soporte opcional de preferencia del sistema
- 🧩 **Hook de configuración** (`useEditorConfig`) para control dinámico
- 💅 **Estilos con Vanilla Extract**
- 📦 **TypeScript Ready + NPM Ready**

---

## 🏗️ Arquitectura del proyecto

### **Estructura de directorios**

```
src/
├── config/                    ← Configuración centralizada
│   └── editor-config.ts      ← Config del editor y temas
├── hooks/                     ← Hooks reutilizables
│   ├── useEditorConfig.ts    ← Config dinámica del editor
│   └── useTheme.ts           ← Gestión de temas
├── features/
│   └── rich-text-editor/     ← Editor principal
│       ├── components/        ← Componentes del editor
│       │   ├── color-menu/    ← Menús de selección de color
│       │   ├── editor-content/← Contenido principal
│       │   ├── footer/        ← Pie del editor
│       │   ├── layout/        ← Layout y estructura
│       │   ├── preview/       ← Modo vista previa
│       │   └── toolbar/       ← Barra de herramientas
│       ├── controls/          ← Controles específicos
│       │   ├── image-control/ ← Control de imágenes
│       │   ├── link-control/  ← Control de enlaces
│       │   └── video-control/ ← Control de videos
│       ├── menus/             ← Menús de la toolbar
│       │   ├── align-menu/    ← Alineación de texto
│       │   ├── color-menu/    ← Colores y resaltado
│       │   ├── format-menu/   ← Formato básico
│       │   ├── heading-menu/  ← Encabezados
│       │   ├── highlight-menu/← Resaltado
│       │   ├── list-menu/     ← Listas
│       │   └── table-menu/    ← Tablas
│       ├── context/           ← Contexto y estado
│       │   ├── provider/      ← Provider del contexto
│       │   └── context/       ← Hook del contexto
│       ├── hooks/             ← Hooks específicos
│       ├── config/            ← Configuración específica
│       │   └── editor-extensions.ts ← Extensiones de Tiptap
│       └── types/             ← Tipos específicos
├── styles/                     ← Sistema de estilos (Vanilla Extract)
│   ├── theme/                 ← Sistema de temas
│   ├── globals/               ← Estilos globales
│   └── editor/                ← Estilos específicos del editor
├── components/                 ← Componentes UI reutilizables
│   └── ui/                    ← Componentes base del sistema
│       ├── button/            ← Botones con variantes
│       ├── dropdown/          ← Menús desplegables
│       ├── spacer/            ← Espaciadores
│       └── toolbar/           ← Barras de herramientas
├── lib/                        ← Utilidades y extensiones
│   ├── image-control/         ← Control de imágenes
│   ├── link-control/          ← Control de enlaces
│   ├── youtube-control/       ← Control de videos YouTube
│   └── tiptap-utils/          ← Utilidades de Tiptap
├── main.tsx                    ← Punto de entrada
└── App.tsx                     ← Componente raíz
```

### **Principios de diseño**

#### **1. Separación de responsabilidades**

- **`config/`**: Configuración centralizada y tipos
- **`features/`**: Lógica de negocio específica del editor
- **`components/`**: Componentes UI reutilizables
- **`styles/`**: Sistema de estilos y temas
- **`hooks/`**: Lógica reutilizable y gestión de estado
- **`lib/`**: Utilidades y extensiones de terceros

#### **2. Patrón de composición**

- **Componentes modulares** que se pueden combinar
- **Hooks personalizados** para lógica reutilizable
- **Context API** para estado compartido del editor
- **Sistema de temas** con variables CSS

#### **3. Gestión de estado**

- **Context API** para estado global del editor
- **Hooks personalizados** para lógica específica
- **Configuración centralizada** con tipos TypeScript
- **Sistema de temas** reactivo

#### **4. Sistema de estilos**

- **Vanilla Extract** para CSS-in-JS con TypeScript
- **Variables CSS** para temas dinámicos
- **Estilos modulares** por funcionalidad
- **Sistema de temas** claro/oscuro

## 🚀 Instalación

```bash
npm install tiptap-rich-text-editor

```

## 💻 Uso y ejemplos

### **Uso básico**

```tsx
import { RichTextEditor } from 'tiptap-rich-text-editor';

function App() {
  return (
    // Editor con toggle de tema habilitado
    <RichTextEditor themeToggleEnabled={true} />
  );
}

export default App;
```

### **Ejemplos de configuración**

#### **1️⃣ Solo modo claro (sin modo oscuro)**

```tsx
<RichTextEditor
  config={{
    theme: {
      darkMode: false,
    },
  }}
/>
```

#### **2️⃣ Solo modo oscuro (sin modo claro)**

```tsx
<RichTextEditor
  config={{
    theme: {
      darkMode: true,
    },
  }}
/>
```

#### **3️⃣ Habilitar ambos modos (claro y oscuro)**

```tsx
<RichTextEditor
  config={{
    theme: {
      darkMode: false, // inicia en claro, pero soporta ambos
      colors: {
        light: { background: '#ffffff', textPrimary: '#000000' },
        dark: { background: '#1a1a1a', textPrimary: '#ffffff' },
      },
    },
  }}
/>
```

#### **4️⃣ Personalizar SOLO modo claro**

```tsx
<RichTextEditor
  config={{
    theme: {
      darkMode: false,
      colors: {
        light: {
          background: '#fef3c7', // Fondo principal
          textPrimary: '#92400e', // Texto principal
          textSecondary: '#92400e', // Texto secundario
          toolbarBackground: '#fde68a', // Fondo de la barra de herramientas
          border: '#f59e0b', // Bordes
          buttonHoverBackground: '#fef3c7', // Fondo de botones al hacer hover
          buttonActiveBackground: '#fde68a', // Fondo de botones activos
          buttonActiveText: '#92400e', // Texto de botones activos
          iconColor: '#92400e', // Color de iconos
          iconActiveColor: '#d97706', // Color de iconos activos
          shadow: '0 4px 6px rgba(245, 158, 11, 0.1)', // Sombras
          focusRing: '0 0 0 3px rgba(245, 158, 11, 0.5)', // Anillo de enfoque
          scrollThumb: '#f59e0b', // Scrollbar
        },
      },
    },
  }}
/>
```

#### **5️⃣ Personalizar SOLO modo oscuro**

```tsx
<RichTextEditor
  config={{
    theme: {
      darkMode: true,
      colors: {
        dark: {
          background: '#111827', // Fondo principal
          textPrimary: '#f9fafb', // Texto principal
          textSecondary: '#e2e8f0', // Texto secundario
          toolbarBackground: '#1f2937', // Fondo de la barra de herramientas
          border: '#4a5568', // Bordes
          buttonHoverBackground: '#4a5568', // Fondo de botones al hacer hover
          buttonActiveBackground: '#3182ce', // Fondo de botones activos
          buttonActiveText: '#f7fafc', // Texto de botones activos
          iconColor: '#a0aec0', // Color de iconos
          iconActiveColor: '#63b3ed', // Color de iconos activos
          shadow: '0 1px 2px rgba(0, 0, 0, 0.5)', // Sombras
          focusRing: '0 0 0 3px rgba(99, 179, 237, 0.5)', // Anillo de enfoque
          scrollThumb: '#4a5568', // Scrollbar
        },
      },
    },
  }}
/>
```

#### **6️⃣ Personalizar ambos (claro y oscuro)**

```tsx
<RichTextEditor
  config={{
    theme: {
      darkMode: false,
      colors: {
        light: {
          background: '#ecfccb', // Fondo principal
          textPrimary: '#166534', // Texto principal
          textSecondary: '#166534', // Texto secundario
          toolbarBackground: '#bbf7d0', // Fondo de la barra de herramientas
          border: '#16a34a', // Bordes
          buttonHoverBackground: '#dcfce7', // Fondo de botones al hacer hover
          buttonActiveBackground: '#bbf7d0', // Fondo de botones activos
          buttonActiveText: '#166534', // Texto de botones activos
          iconColor: '#16a34a', // Color de iconos
          iconActiveColor: '#15803d', // Color de iconos activos
          shadow: '0 4px 6px rgba(22, 101, 52, 0.1)', // Sombras
          focusRing: '0 0 0 3px rgba(22, 101, 52, 0.5)', // Anillo de enfoque
          scrollThumb: '#16a34a', // Scrollbar
        },
        dark: {
          background: '#052e16', // Fondo principal
          textPrimary: '#bbf7d0', // Texto principal
          textSecondary: '#bbf7d0', // Texto secundario
          toolbarBackground: '#065f46', // Fondo de la barra de herramientas
          border: '#059669', // Bordes
          buttonHoverBackground: '#064e3b', // Fondo de botones al hacer hover
          buttonActiveBackground: '#047857', // Fondo de botones activos
          buttonActiveText: '#bbf7d0', // Texto de botones activos
          iconColor: '#10b981', // Color de iconos
          iconActiveColor: '#34d399', // Color de iconos activos
          shadow: '0 1px 2px rgba(0, 0, 0, 0.5)', // Sombras
          focusRing: '0 0 0 3px rgba(16, 185, 129, 0.5)', // Anillo de enfoque
          scrollThumb: '#059669', // Scrollbar
        },
      },
    },
  }}
/>
```

## ⚙️ API de Configuración

### **Config disponible**

```tsx
type EditorThemeConfig = {
  darkMode: boolean; // habilitar / deshabilitar modo oscuro
  useSystemPreference?: boolean; // si respeta preferencias del SO
  colors?: {
    light?: {
      background?: string;
      textPrimary?: string;
      toolbarBackground?: string;
      [key: string]: string;
    };
    dark?: {
      background?: string;
      textPrimary?: string;
      toolbarBackground?: string;
      [key: string]: string;
    };
  };
};
```

## 🪝 Hook useEditorConfig

Permite modificar la configuración en tiempo real:

```tsx
import { useEditorConfig } from 'rich-edit';

const { setDarkMode, setColors, isDarkMode, getColor } = useEditorConfig(userConfig);

setDarkMode(true); // Forzar oscuro
setColors('light', { background: '#fef3c7' }); // Cambiar paleta claro
setColors('dark', { background: '#1f2937' }); // Cambiar paleta oscuro
```

## 🔒 Limitaciones

- ❌ **No se pueden deshabilitar funcionalidades** del editor
- ❌ **No se pueden eliminar estilos** base
- ✅ **Solo se puede personalizar** colores y tema (oscuro/claro)

## 📄 Licencia

MIT
