import { useState, useCallback } from 'react';
import Editor from '../components/Editor';
import { Preview } from '../components/Preview';
import { Toolbar } from '../components/Toolbar';
import { useMarkdown } from '../hooks/useMarkdown';
import { useLocalStorage } from '../hooks/useLocalStorage';

const INITIAL_MARKDOWN = `# Welcome to Emmanuel's Markdown Preview! 

## What is this?
A **real-time** markdown editor with live preview. Start typing to see the magic!

## Features Demonstrated

### Text Formatting
- **Bold text** with double asterisks
- *Italic text* with single asterisks  
- ***Bold and italic*** with triple asterisks
- ~~Strikethrough~~ with double tildes

### Lists
#### Unordered List
- Item 1
- Item 2
  - Nested item 2.1
  - Nested item 2.2
  - Nested item 2.3
- Item 3
  - Nested item 3.1

#### Ordered List
1. First item
2. Second item
3. Third item

### Links and Images
[Visit GitHub](https://github.com)

![Placeholder Image](https://avatar.iran.liara.run/public?v=2)

### Code Examples
Inline code: \`const x = 10;\`

Code block:
\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('World'));
\`\`\`

### Blockquote
> "The only way to do great work is to love what you do."  
> — Steve Jobs

### Horizontal Rule
---

### Table
| Feature | Status |
|---------|--------|
| Headings | ✅ |
| Lists | ✅ |
| Code Blocks | ✅ |
| Links | ✅ |

---

**Start editing** to see your changes in real-time!
`;

const Home = () => {
  // Hooks
  const [savedMarkdown, setSavedMarkdown] = useLocalStorage(
    'markdown-content', 
    INITIAL_MARKDOWN
  );
  const { markdown, html, setMarkdown, isLoading } = useMarkdown(savedMarkdown);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Track unsaved changes
  const handleMarkdownChange = useCallback((newMarkdown: string) => {
    setMarkdown(newMarkdown);
    setHasUnsavedChanges(newMarkdown !== savedMarkdown);
  }, [setMarkdown, savedMarkdown]);

  // Save to local storage
  const handleSave = useCallback(() => {
    setSavedMarkdown(markdown);
    setHasUnsavedChanges(false);
    
    // Show success feedback
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in';
    toast.textContent = '✓ Saved to local storage!';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
  }, [markdown, setSavedMarkdown]);

  // Clear editor
  const handleClear = useCallback(() => {
    if (confirm('Are you sure you want to clear all content? This cannot be undone.')) {
      setMarkdown('');
      setHasUnsavedChanges(true);
    }
  }, [setMarkdown]);

  // Download as .md file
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

  // Upload .md file
  const handleUpload = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.md,.txt,.markdown';
    
    input.onchange = (e: Event) => {
      const target = e.target as HTMLInputElement;
      const file = target.files?.[0];
      if (!file) return;

      // Validate file size
      if (file.size > 5 * 1024 * 1024) {
        alert('File is too large. Maximum size is 5MB.');
        return;
      }

      const reader = new FileReader();
      
      reader.onload = (event: ProgressEvent<FileReader>) => {
        try {
          const content = event.target?.result;
          if (typeof content === 'string') {
            setMarkdown(content);
            setHasUnsavedChanges(true);
          }
        } catch (error) {
          console.error('File reading failed:', error);
          alert('Failed to read file');
        }
      };
      
      reader.onerror = () => {
        alert('Failed to read file');
      };
      
      reader.readAsText(file);
    };
    
    input.click();
  }, [setMarkdown]);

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
      
      {/* Main Content - Side by Side on Desktop, Stacked on Mobile */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Editor Panel */}
        <section 
          className="w-full lg:w-1/2 h-1/2 lg:h-full border-b lg:border-b-0 lg:border-r border-gray-200"
          aria-label="Markdown editor section"
        >
          <Editor 
            value={markdown} 
            onChange={handleMarkdownChange}
          />
        </section>
        
        {/* Preview Panel */}
        <section 
          className="w-full lg:w-1/2 h-1/2 lg:h-full bg-gray-50"
          aria-label="Markdown preview section"
        >
          <Preview 
            html={html} 
            isLoading={isLoading}
          />
        </section>
      </main>
    </div>
  );
};

export default Home;