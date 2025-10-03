import { marked } from 'marked';
import DOMPurify from 'dompurify';

// Configure marked for better rendering
marked.setOptions({
  gfm: true, // GitHub Flavored Markdown
  breaks: true,
  headerIds: true,
  mangle: false,
  sanitize: false, // We'll use DOMPurify for sanitization
});

/**
 * Parses markdown to HTML with sanitization
 * Ensures proper rendering of:
 * - Headings (h1-h6)
 * - Paragraphs
 * - Lists (ordered, unordered)
 * - Bold/Italic text
 * - Links
 * - Images
 * - Code blocks with syntax highlighting
 */
export const parseMarkdown = (markdown) => {
  if (!markdown || typeof markdown !== 'string') {
    return '';
  }

  try {
    // Parse markdown to HTML
    const rawHTML = marked.parse(markdown);
    
    // Sanitize HTML to prevent XSS attacks
    const cleanHTML = DOMPurify.sanitize(rawHTML, {
      ALLOWED_TAGS: [
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'p', 'br', 'strong', 'em', 'u', 's', 'del',
        'a', 'img', 'code', 'pre',
        'ul', 'ol', 'li',
        'blockquote', 'hr',
        'table', 'thead', 'tbody', 'tr', 'th', 'td'
      ],
      ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'class']
    });
    
    return cleanHTML;
  } catch (error) {
    console.error('Markdown parsing error:', error);
    return '<p class="text-red-600">Error parsing markdown</p>';
  }
};