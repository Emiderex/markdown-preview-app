import { useEffect, useRef, memo } from 'react';

/**
 * Preview Component - Rendered Markdown display
 * Requirements met:
 * - Real-time HTML rendering
 * - Proper display of all Markdown elements
 * - Semantic HTML with ARIA attributes
 */
const PreviewComponent = ({ html, isLoading = false }) => {
  const previewRef = useRef(null);

  // Auto-scroll to bottom on new content (optional UX improvement)
  useEffect(() => {
    if (previewRef.current) {
      const isScrolledToBottom = 
        previewRef.current.scrollHeight - previewRef.current.clientHeight <= 
        previewRef.current.scrollTop + 100;
      
      if (isScrolledToBottom) {
        previewRef.current.scrollTop = previewRef.current.scrollHeight;
      }
    }
  }, [html]);

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="bg-gray-100 px-4 py-3 border-b border-gray-200">
        <h2 
          className="font-semibold text-gray-800 text-sm uppercase tracking-wide"
          id="preview-label"
        >
          Preview
          {isLoading && (
            <span className="ml-2 text-xs text-blue-600 animate-pulse">
              Rendering...
            </span>
          )}
        </h2>
      </div>
      
      {/* Preview Content */}
      <div
        ref={previewRef}
        className="flex-1 p-6 overflow-auto scrollbar-thin"
        role="region"
        aria-labelledby="preview-label"
        aria-live="polite"
        aria-atomic="false"
      >
        {html ? (
          <article 
            className="prose prose-sm md:prose-base lg:prose-lg max-w-none
                       prose-headings:font-bold prose-a:text-blue-600 
                       prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 
                       prose-code:rounded prose-code:before:content-none 
                       prose-code:after:content-none
                       prose-pre:bg-gray-900 prose-pre:text-gray-100"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <div className="text-gray-400 italic">
            Your preview will appear here...
          </div>
        )}
      </div>
    </div>
  );
};

export const Preview = memo(PreviewComponent);