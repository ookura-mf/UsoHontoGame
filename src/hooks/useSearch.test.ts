import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useSearch } from './useSearch';

type Item = { title: string; name: string };

const items: Item[] = [
  { title: 'アリスのゲーム', name: 'alice' },
  { title: 'ボブのクイズ', name: 'bob' },
  { title: 'チャーリーの謎', name: 'charlie' },
];

describe('useSearch', () => {
  it('初期状態ではすべてのアイテムを返す', () => {
    const { result } = renderHook(() => useSearch({ items, searchKey: 'title' }));

    expect(result.current.searchQuery).toBe('');
    expect(result.current.filteredItems).toEqual(items);
    expect(result.current.hasResults).toBe(true);
  });

  it('クエリに一致するアイテムのみ返す', () => {
    const { result } = renderHook(() => useSearch({ items, searchKey: 'title' }));

    act(() => result.current.setSearchQuery('ボブ'));

    expect(result.current.filteredItems).toEqual([items[1]]);
    expect(result.current.hasResults).toBe(true);
  });

  it('大文字小文字を区別せずに検索する', () => {
    const { result } = renderHook(() => useSearch({ items, searchKey: 'name' }));

    act(() => result.current.setSearchQuery('ALICE'));

    expect(result.current.filteredItems).toEqual([items[0]]);
  });

  it('部分一致で検索する', () => {
    const { result } = renderHook(() => useSearch({ items, searchKey: 'title' }));

    act(() => result.current.setSearchQuery('の'));

    expect(result.current.filteredItems).toHaveLength(3);
  });

  it('一致しない場合は空配列を返し hasResults が false になる', () => {
    const { result } = renderHook(() => useSearch({ items, searchKey: 'title' }));

    act(() => result.current.setSearchQuery('存在しないゲーム'));

    expect(result.current.filteredItems).toEqual([]);
    expect(result.current.hasResults).toBe(false);
  });

  it('クエリをクリアするとすべてのアイテムに戻る', () => {
    const { result } = renderHook(() => useSearch({ items, searchKey: 'title' }));

    act(() => result.current.setSearchQuery('ボブ'));
    act(() => result.current.setSearchQuery(''));

    expect(result.current.filteredItems).toEqual(items);
  });

  it('items が空配列のとき filteredItems も空配列を返す', () => {
    const { result } = renderHook(() => useSearch({ items: [], searchKey: 'title' }));

    expect(result.current.filteredItems).toEqual([]);
    expect(result.current.hasResults).toBe(false);
  });
});
