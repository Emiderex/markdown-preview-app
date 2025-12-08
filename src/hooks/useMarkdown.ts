import { useState, useMemo } from 'react';
import { parseMarkdown } from '../utils/markdownParser';
import { useDebounce } from './useDebounce';

export const useMarkdown = (initialValue = '') => {
  const [markdown, setMarkdown] = useState(initialValue);
  const [isLoading, setIsLoading] = useState(false);
  
  const debouncedMarkdown = useDebounce(markdown, 150);
  
  // Preventing unnecessary re-parsing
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