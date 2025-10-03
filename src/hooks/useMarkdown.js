import { useState, useEffect, useMemo } from 'react';
import { parseMarkdown } from '../utils/markdownParser';
import { useDebounce } from './useDebounce';

export const useMarkdown = (initialValue = '') => {
  const [markdown, setMarkdown] = useState(initialValue);
  const [isLoading, setIsLoading] = useState(false);
  
  // Debounce markdown for performance
  const debouncedMarkdown = useDebounce(markdown, 150);
  
  // Memoize HTML to prevent unnecessary re-parsing
  const html = useMemo(() => {
    setIsLoading(true);
    try {
      return parseMarkdown(debouncedMarkdown);
    } finally {
      setIsLoading(false);
    }
  }, [debouncedMarkdown]);

  return { markdown, html, setMarkdown, isLoading };
};