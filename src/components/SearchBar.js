'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// Debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default function SearchBar({ placeholder = 'Search posts...', debounceMs = 400 }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [isTyping, setIsTyping] = useState(false);
  
  const debouncedQuery = useDebounce(query, debounceMs);

  // Sync with URL params when navigating
  useEffect(() => {
    const urlQuery = searchParams.get('q') || '';
    if (urlQuery !== query && !isTyping) {
      setQuery(urlQuery);
    }
  }, [searchParams]);

  // Perform search when debounced value changes
  useEffect(() => {
    const trimmedQuery = debouncedQuery.trim();
    const currentUrlQuery = searchParams.get('q') || '';

    // Only navigate if the query has actually changed
    if (trimmedQuery !== currentUrlQuery) {
      if (trimmedQuery) {
        router.push(`/blog?q=${encodeURIComponent(trimmedQuery)}`);
      } else if (currentUrlQuery) {
        // Only navigate to /blog if we're clearing an existing search
        router.push('/blog');
      }
    }
    setIsTyping(false);
  }, [debouncedQuery, router, searchParams]);

  const handleChange = (e) => {
    setIsTyping(true);
    setQuery(e.target.value);
  };

  const handleClear = () => {
    setQuery('');
    setIsTyping(false);
    router.push('/blog');
  };

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 pl-10 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
        />
        
        {/* Search icon / Loading spinner */}
        {isTyping ? (
          <svg
            className="absolute left-3 top-1/3 w-5 h-5 text-blue-500 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        )}

        {/* Clear button */}
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
