import { RichTextEditor } from '@/features/rich-text-editor';
import { appContainer, editorWrapper } from './styles';

function App() {
  return (
    <div className={appContainer}>
      <div className={editorWrapper}>
        <RichTextEditor themeToggleEnabled={true} />
      </div>
    </div>
  );
}

export default App;
