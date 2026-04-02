import CodeMirror from '@uiw/react-codemirror';
import { markdown } from '@codemirror/lang-markdown';
import { githubLight } from '@uiw/codemirror-theme-github';

export const EditorWithSyntax = ({ value, onChange }) => {
  return (
    <div className="h-full flex flex-col">
      <div className="bg-gray-100 px-4 py-3 border-b">
        <h2 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">
          Markdown Editor (with syntax highlighting)
        </h2>
      </div>
      
      <CodeMirror
        value={value}
        height="100%"
        extensions={[markdown()]}
        theme={githubLight}
        onChange={onChange}
        className="flex-1"
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          foldGutter: true,
        }}
      />
    </div>
  );
};