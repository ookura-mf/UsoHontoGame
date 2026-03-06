/**
 * useActiveGames Hook
 * Feature: 005-top-active-games (User Story 4)
 *
 * Custom hook for fetching active games with auto-refresh capability
 * Uses React Query for caching, background refetching, and optimistic updates
 */

'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import type { ActiveGameListItem } from '@/types/game';

export interface UseActiveGamesOptions {
  /** Refetch interval in milliseconds (default: 30000 / 30 seconds) */
  refetchInterval?: number;
  /** Number of games to fetch per page */
  limit?: number;
}

export interface UseActiveGamesResult {
  /** Array of active games */
  games: ActiveGameListItem[];
  /** Whether initial load is in progress */
  isLoading: boolean;
  /** Whether any fetch (including background) is in progress */
  isFetching: boolean;
  /** Error object if fetch failed */
  error: Error | null;
  /** Function to manually trigger refetch */
  refetch: () => Promise<void>;
  /** Whether there are more games to load */
  hasMore: boolean;
  /** Total count of active games */
  total: number;
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
}

/**
 * Hook for fetching active games with auto-refresh
 *
 * @param options - Configuration options
 * @returns Active games data and query state
 *
 * @example
 * ```tsx
 * function TopPage() {
 *   const { games, isLoading, error, refetch } = useActiveGames();
 *
 *   if (isLoading) return <LoadingSkeleton />;
 *   if (error) return <ErrorState onRetry={refetch} />;
 *
 *   return <ActiveGamesList games={games} />;
 * }
 * ```
 */
export function useActiveGames(options: UseActiveGamesOptions = {}): UseActiveGamesResult {
  const { refetchInterval = 30000, limit = 20 } = options;

  const {
    data,
    isLoading,
    isFetching,
    error,
    refetch: queryRefetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['activeGames', { limit }],
    queryFn: async ({ pageParam }) => {
      // Fetch from API endpoint instead of server action
      const params = new URLSearchParams();
      if (limit) params.append('limit', limit.toString());
      if (pageParam) params.append('cursor', pageParam.toString());

      const response = await fetch(`/api/games/active?${params.toString()}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.details || error.error || 'Failed to fetch active games');
      }

      return response.json()
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    refetchInterval,
    refetchIntervalInBackground: true,
    staleTime: 30000, // Consider data stale after 30 seconds
    gcTime: 5 * 60 * 1000, // Keep in cache for 5 minutes
    refetchOnWindowFocus: true, // Refetch when user returns to tab
    refetchOnReconnect: true, // Refetch when network reconnects
  });

  const refetch = async () => {
    await queryRefetch();
  };

  const games = data?.pages.flatMap(page => page.games) ?? [];
  const total = data?.pages[0]?.total ?? 0; // Total count is usually in the first page

  return {
    games,
    isLoading,
    isFetching,
    error: error as Error | null,
    refetch,
    hasMore: hasNextPage ?? false,
    fetchNextPage,
    total,
    isFetchingNextPage,
  };
}
