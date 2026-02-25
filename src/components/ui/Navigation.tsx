'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/hooks/useLanguage';

export function Navigation() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const isPlayerView = pathname === '/'
  const isModeratorView = pathname.startsWith('/games');

  return (
    <div className="flex items-center gap-6">
      <div className="text-lg font-semibold text-gray-900">ウソホントゲーム</div>
      <nav className="flex items-center gap-1">
        <Link
          href="/"
          className={`rounded px-3 py-1.5 text-sm font-medium transition-colors ${
            isPlayerView
              ? 'bg-gray-100 text-gray-900'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
          }`}
        >
          {t('navigation.home')}
        </Link>
        <Link
          href="/games"
          className={`rounded px-3 py-1.5 text-sm font-medium transition-colors ${
            isModeratorView
              ? 'bg-gray-100 text-gray-900'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
          }`}
        >
          {t('navigation.gameList')}
        </Link>
      </nav>
    </div>
  )
}