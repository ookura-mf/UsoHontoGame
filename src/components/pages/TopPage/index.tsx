// TOP Page Components
// Feature: 001-session-top-page, 005-top-active-games, 008-i18n-support
// Presentational components for the home/landing page

'use client';

import { ActiveGamesList } from '@/components/domain/game/ActiveGamesList';
import { NicknameInput } from '@/components/domain/session/NicknameInput';
import { EmptyState } from '@/components/ui/EmptyState';
import { Header } from '@/components/ui/Header';
import { useLanguage } from '@/hooks/useLanguage';
import { useSearch } from '@/hooks/useSearch';
import type { TopPageProps } from './TopPage.types';
import { useInView } from 'react-intersection-observer';

/**
 * TopPageNicknameSetup - Component for nickname setup state
 * Displayed when user doesn't have a nickname set
 * Pure presentational component with no business logic
 *
 * Feature 008: Added Header with language switcher, i18n support
 */
export function TopPageNicknameSetup() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex min-h-[calc(100vh-56px)] items-center justify-center p-4">
        <NicknameInput />
      </div>
    </div>
  );
}

/**
 * TopPage - Main component for logged-in users
 * Displayed when user has nickname set
 * Pure presentational component with no business logic
 *
 * Feature 005: Now displays only active games (出題中 status)
 * Feature 006: Passes currentSessionId for dashboard authorization
 * Feature 008: Added Header with language switcher, full i18n support
 * Shows empty state when no active games available
 *
 * @param props - Component props including nickname, games, and currentSessionId
 */
export function TopPage({ nickname, games, currentSessionId, hasMore, fetchNextPage, isFetchingNextPage }: TopPageProps) {
  const { t } = useLanguage();
  const { searchQuery, setSearchQuery, filteredItems: filteredGames, hasResults } = useSearch({
    items: games ?? [],
    searchKey: 'title',
  });

  const { ref: loadMoreRef } = useInView({
    onChange: (inView) => {
      if (inView && hasMore && !isFetchingNextPage) {
        fetchNextPage();
      }
  }});

  const hasGames = games && games.length > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="p-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">
              {t('session.welcome')}, {nickname}!
            </h1>
          </div>

          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-gray-800">{t('game.activeGames')}</h2>
            {hasGames && (
              <div className="relative w-72">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('common.searchPlaceholder')}
                  className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  aria-label={t('common.search')}
                />
                <svg
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  width="14"
                  height="14"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </div>

          {!hasGames ? (
            <EmptyState
              message={t('emptyState.noActiveGames')}
              subMessage={t('emptyState.waitForGames')}
            />
          ) : !hasResults ? (
            <EmptyState
              message={t('emptyState.noGamesFound')}
              subMessage={`"${searchQuery}"`}
            />
          ) : (
            <>
              <ActiveGamesList games={filteredGames} currentSessionId={currentSessionId} />
              {!hasMore && (
                <div className="mt-6 flex items-center justify-center">
                  <span className="text-gray-500">{t('status.messages.allDisplayed')}</span>
                </div>
              )}
              <div ref={loadMoreRef} className="h-10" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
