'use client';

import { useMemo, useState } from 'react';

interface UseSearchParams<T> {
  /** Array of items to search through */
  items: T[];
  /** Key of item to match against search query */
  searchKey: keyof T;
}

interface UseSearchReturn<T> {
  /** Current search query string */
  searchQuery: string;
  /** Setter for search query */
  setSearchQuery: (query: string) => void;
  /** Filtered items matching the search query */
  filteredItems: T[];
  /** Whether any items match the current search query */
  hasResults: boolean;
}

/**
 * Generic search hook for filtering arrays by a string field
 * Performs case-insensitive partial match on the specified key
 *
 * @example
 * const { searchQuery, setSearchQuery, filteredItems, hasResults } = useSearch({
 *   items: games,
 *   searchKey: 'title',
 * });
 */
export function useSearch<T>({ items, searchKey }: UseSearchParams<T>): UseSearchReturn<T> {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(
    () =>
      items.filter((item) =>
        String(item[searchKey]).toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [items, searchQuery, searchKey]
  );

  return {
    searchQuery,
    setSearchQuery,
    filteredItems,
    hasResults: filteredItems.length > 0,
  };
}
