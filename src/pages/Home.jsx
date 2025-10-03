import { useState, useCallback, useRef, useEffect } from 'react';
import { Editor } from '../components/Editor';
import { Preview } from '../components/Preview';
import { Toolbar } from '../components/Toolbar';
import { useMarkdown } from '../hooks/useMarkdown';
import { useLocalStorage } from '../hooks/useLocalStorage';

const INITIAL_MARKDOWN = `# Welcome to Emmanuel's Markdown Preview! 

## Features
- **Bold**
- *Italic*
- ~~Strikethrough~~
- [Link](https://github.com)
- \`Inline code\`

\`\`\`javascript
console.log("Hello World!");
\`\`\`
`;

export const Home = () => {
  // Local storage + markdown state
  const [savedMarkdown, setSavedMarkdown] = useLocalStorage(
    'markdown-content',
    INITIAL_MARKDOWN
  );
  const { markdown, html, setMarkdown, isLoading } = useMarkdown(savedMarkdown);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // ✅ Resizing state
  const [editorWidth, setEditorWidth] = useState(50); // default 50%
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef(null);

  // Handle markdown change
  const handleMarkdownChange = useCallback((newMarkdown) => {
    setMarkdown(newMarkdown);
    setHasUnsavedChanges(newMarkdown !== savedMarkdown);
  }, [setMarkdown, savedMarkdown]);

  // Save
  const handleSave = useCallback(() => {
    setSavedMarkdown(markdown);
    setHasUnsavedChanges(false);

    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in';
    toast.textContent = '✓ Saved to local storage!';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
  }, [markdown, setSavedMarkdown]);

  // Clear
  const handleClear = useCallback(() => {
    if (confirm('Are you sure you want to clear all content?')) {
      setMarkdown('');
      setHasUnsavedChanges(true);
    }
  }, [setMarkdown]);

  // Download
  const handleDownload = useCallback(() => {
    try {
      const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `markdown-${Date.now()}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download file');
    }
  }, [markdown]);

  // Upload
  const handleUpload = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.md,.txt,.markdown';

    input.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        alert('File is too large. Max size is 5MB.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result;
        if (typeof content === 'string') {
          setMarkdown(content);
          setHasUnsavedChanges(true);
        }
      };
      reader.onerror = () => alert('Failed to read file');
      reader.readAsText(file);
    };

    input.click();
  }, [setMarkdown]);

  // ✅ Resizing handlers
  const handleMouseMove = (e) => {
    if (!isResizing || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const newWidth = ((e.clientX - rect.left) / rect.width) * 100;
    if (newWidth >= 20 && newWidth <= 80) {
      setEditorWidth(newWidth);
    }
  };

  const handleMouseUp = () => setIsResizing(false);

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  return (
    <div className="h-screen flex flex-col">
      {/* Toolbar */}
      <Toolbar
        onSave={handleSave}
        onClear={handleClear}
        onDownload={handleDownload}
        onUpload={handleUpload}
        hasUnsavedChanges={hasUnsavedChanges}
      />

      {/* Main Content with resizable layout */}
      <main
        ref={containerRef}
        className="flex-1 flex overflow-hidden"
        style={{ cursor: isResizing ? 'col-resize' : 'default' }}
      >
        {/* Editor */}
        <section
          className="relative h-full border-r border-gray-200"
          style={{ width: `${editorWidth}%` }}
        >
          <Editor value={markdown} onChange={handleMarkdownChange} />

          {/* Resize Handle */}
          <div
            className="absolute top-0 right-0 h-full w-1 bg-gray-300 hover:bg-gray-400 cursor-col-resize"
            onMouseDown={() => setIsResizing(true)}
            title="Drag to resize"
          />
        </section>

        {/* Preview */}
        <section
          className="h-full bg-gray-50 overflow-auto"
          style={{ width: `${100 - editorWidth}%` }}
        >
          <Preview html={html} isLoading={isLoading} />
        </section>
      </main>
    </div>
  );
};
