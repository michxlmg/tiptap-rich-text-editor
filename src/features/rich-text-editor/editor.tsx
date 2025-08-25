import React from 'react';
import { EditorProvider, useEditorContext } from './context';
import { EditorLayout, EditorToolbar, EditorContent, Preview, Footer } from './components';
import { type EditorInnerProps, type RichTextEditorProps } from './types';

const EditorInner: React.FC<EditorInnerProps> = ({ themeToggleEnabled = true }) => {
  const { isPreviewMode } = useEditorContext();

  return (
    <EditorLayout themeToggleEnabled={themeToggleEnabled}>
      {!isPreviewMode && <EditorToolbar themeToggleEnabled={themeToggleEnabled} />}
      {isPreviewMode ? <Preview /> : <EditorContent />}
      <Footer />
    </EditorLayout>
  );
};

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ themeToggleEnabled = true }) => {
  const initialContent = `
<h2>Introducción</h2>
<p>
En el ámbito de la creación de contenido digital, los editores de texto sirven como herramientas fundamentales. Permiten a los usuarios introducir, modificar y estructurar texto en diversos formatos. Un editor de texto es un software utilizado para editar archivos de texto plano, esenciales en programación, configuración, documentación y más.
</p>
<h3>¿Qué es un editor de texto?</h3>
<p>
Un editor de texto es un tipo de programa utilizado para editar texto plano. A diferencia de los procesadores de texto, que incluyen funciones de formato y otras características complejas, los editores de texto se centran en manejar texto de manera sencilla. Son cruciales para desarrolladores, escritores y cualquier persona que trabaje con archivos de texto.
</p>

<h3>Características clave</h3>
<ul>
  <li><p>Resaltado de sintaxis para varios lenguajes de programación</p></li>
  <li><p>Funcionalidad de búsqueda y reemplazo</p></li>
  <li><p>Soporte para múltiples formatos de archivo</p></li>
  <li><p>Interfaces y temas personalizables</p></li>
</ul>
<h2>Comenzando</h2>
<h3>Instalación</h3>
<p>
Para comenzar a usar un editor de texto, generalmente necesitas descargarlo e instalarlo desde el sitio web oficial. Por ejemplo, para instalar un editor de texto popular, podrías usar un gestor de paquetes con un comando como:
</p>
<pre><code class="language-bash">sudo apt-get install nombre-del-editor</code></pre>
<h3>Configuración básica</h3>
<p>Una vez instalado, puedes abrir el editor y comenzar un nuevo archivo:</p>
<pre><code class="language-javascript">// Abrir el editor
const editor = openEditor({
  fileType: 'text',
  content: '¡Hola, Mundo!',
});
// Mostrar el contenido
editor.renderContent();</code></pre>
<h3>Usando plugins</h3>
<p>Muchos editores de texto soportan plugins para extender su funcionalidad. Aquí te mostramos cómo podrías agregar un plugin:</p>
<pre><code class="language-javascript">import { usePlugin } from 'editor-plugin'
const TextEditor = () => {
  const editor = usePlugin({
    plugin: 'corrector-ortografico',
    config: { language: 'es' },
  });
  return <EditorContent editor={editor} />
}
export default TextEditor</code></pre>
<h2>Personalización</h2>
<p>
Los editores de texto a menudo permiten una amplia personalización. Aquí tienes un ejemplo de cómo podrías personalizar la apariencia del editor:
</p>
<pre><code class="language-javascript">import { useTheme } from 'editor-theme'
const TextEditor = () => {
  const editor = useTheme({
    theme: 'dark',
    fontSize: '14px',
  });
  return <EditorContent editor={editor} />
}
export default TextEditor</code></pre>
<h2>Edición colaborativa</h2>
<p>
Algunos editores de texto avanzados soportan la edición colaborativa, permitiendo que múltiples usuarios trabajen en el mismo documento simultáneamente. Aquí tienes una configuración básica para la edición colaborativa:
</p>
<pre><code class="language-javascript">import { useCollaboration } from 'editor-collaboration'
import * as Y from 'yjs'
import { WebsocketProvider } from 'y-websocket'
const CollaborativeEditor = () => {
  const ydoc = new Y.Doc()
  const provider = new WebsocketProvider('ws://localhost:1234', 'nombre-del-documento', ydoc)
  const editor = useCollaboration({
    document: ydoc,
  });
  return <EditorContent editor={editor} />
}
export default CollaborativeEditor</code></pre>
<h2>Optimización</h2>
<ul>
  <li>
    <p>
      <strong>Atajos de teclado:</strong>
      Aprende y usa atajos de teclado para acelerar tu proceso de edición.
    </p>
  </li>
  <li>
    <p>
      <strong>Macros:</strong>
      Usa macros para automatizar tareas repetitivas y aumentar la productividad.
    </p>
  </li>
  <li>
    <p>
      <strong>Control de versiones:</strong>
      Integra con sistemas de control de versiones para realizar un seguimiento de los cambios y colaborar con otros.
    </p>
  </li>
</ul>
<pre><code class="language-javascript">import { useMacros } from 'editor-macros'
const TextEditor = () => {
  const editor = useMacros({
    macro: 'auto-guardar',
    interval: '5min',
  });
  return <EditorContent editor={editor} />
}
export default TextEditor</code></pre>

<h2>Características avanzadas</h2>
<ul>
  <li><p>Plegado de código y fragmentos para una codificación eficiente</p></li>
  <li><p>Integración con herramientas y servicios externos</p></li>
  <li><p>Búsqueda avanzada con expresiones regulares</p></li>
  <li><p>Edición con múltiples cursores para ediciones simultáneas</p></li>
</ul>
<h2>Aplicaciones en el mundo real</h2>
<p>Los editores de texto se utilizan en una variedad de aplicaciones:</p>
<ul>
  <li><p>Desarrollo de software y codificación</p></li>
  <li><p>Escritura y edición de documentación</p></li>
  <li><p>Configuración de sistemas y servidores</p></li>
  <li><p>Creación y edición de scripts</p></li>
</ul>
<iframe width="200" height="120" allowfullscreen="true" src="https://www.youtube.com/watch?v=VcnROkRhJ34"></iframe>
<h2>Comparación de editores de texto</h2>
<p>
Al elegir un editor de texto, es importante comparar diferentes opciones basándose en sus características, flexibilidad y soporte del ecosistema. La tabla a continuación compara algunos editores de texto populares.
</p>
<table style="width: 480px">
  <colgroup>
    <col style="width: 180px" />
    <col style="width: 100px" />
    <col style="width: 100px" />
    <col style="width: 100px" />
  </colgroup>
  <tbody>
    <tr>
      <th colspan="1" rowspan="1" colwidth="180">
        <p>Característica</p>
      </th>
      <th colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">Editor A</p>
      </th>
      <th colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">Editor B</p>
      </th>
      <th colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">Editor C</p>
      </th>
    </tr>
    <tr>
      <td colspan="1" rowspan="1" colwidth="180">
        <p>Resaltado de sintaxis</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1" colwidth="180">
        <p>Soporte para plugins</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">⚠️</p>
      </td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1" colwidth="180">
        <p>Edición colaborativa</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">❌</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1" colwidth="180">
        <p>Soporte multi-idioma</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">⚠️</p>
      </td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1" colwidth="180">
        <p>Ligero</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">❌</p>
      </td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1" colwidth="180">
        <p>Código abierto</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">✅</p>
      </td>
      <td colspan="1" rowspan="1" colwidth="100">
        <p style="text-align: center">❌</p>
      </td>
    </tr>
  </tbody>
</table>
<h2>Conclusión</h2>
<p>
Los editores de texto son herramientas indispensables para cualquier persona que trabaje con texto, desde desarrolladores hasta escritores. Su versatilidad, opciones de personalización y características avanzadas los hacen adecuados para una amplia gama de tareas y aplicaciones.
</p>
<h2>Recursos</h2>
<ul>
  <li>
    <p>
      <a target="_blank" rel="noopener noreferrer nofollow" href="https://editor.dev/docs">
        Documentación del Editor de Texto
      </a>
    </p>
  </li>
  <li>
    <p>
      <a target="_blank" rel="noopener noreferrer nofollow" href="https://nextjs.org/docs">
        Documentación de Next.js
      </a>
    </p>
  </li>
  <li>
    <p>
      <a target="_blank" rel="noopener noreferrer nofollow" href="https://react.dev/">
        Documentación de React
      </a>
    </p>
  </li>
  <li>
    <p>
      <a target="_blank" rel="noopener noreferrer nofollow" href="https://prosemirror.net/">
        Documentación de ProseMirror
      </a>
    </p>
  </li>
</ul>
  `;

  return (
    <EditorProvider initialContent={initialContent}>
      <EditorInner themeToggleEnabled={themeToggleEnabled} />
    </EditorProvider>
  );
};
