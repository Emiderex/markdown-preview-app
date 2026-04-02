import React, { useRef } from "react";
import { cn } from "../utils/cn";
import { EditorProps } from "../types";

/**
 * Editor Component - Markdown input area
 * Requirements met:
 * - Text area for Markdown input
 * - Proper ARIA labels for accessibility
 * - Semantic HTML
 */
const Editor: React.FC<EditorProps> = ({ value, onChange, className = "" }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  return (
    <div className={cn("h-full flex flex-col bg-white", className)}>
      {/* Header */}
      <div className="bg-gray-100 px-4 py-3 border-b border-gray-200">
        <h2
          className="font-semibold text-gray-800 text-sm uppercase tracking-wide"
          id="editor-label"
        >
          Markdown Editor
        </h2>
      </div>

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 p-4 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset scrollbar-thin"
        placeholder="# Start typing your markdown here...

**Bold text**, *italic text*, and more!

- List item 1
- List item 2
````javascript
const code = 'example';
```"
        aria-labelledby="editor-label"
        aria-describedby="editor-description"
        spellCheck={false}
      />

      {/* Hidden description for screen readers */}
      <span id="editor-description" className="sr-only">
        Enter your markdown content here. The preview will update in real-time.
      </span>
    </div>
  );
};

export default Editor;