import { useEffect, useRef, useState } from 'react';

import {
  extractIdFromUrl,
  fetchCharacters,
  fetchCharactersBySearch,
  fetchFilmsForCharacter,
} from '@/api/swapi';
import { CharacterListItem, SwapiCharacter } from '@/types/swapi';

interface UseCharactersReturn {
  characters: CharacterListItem[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  search: string;
  setSearch: (s: string) => void;
  loadMore: () => void;
  hasMore: boolean;
  retry: () => void;
}

async function resolveItems(
  chars: SwapiCharacter[],
  signal: AbortSignal,
): Promise<CharacterListItem[]> {
  return Promise.all(
    chars.map(async (char) => ({
      id: extractIdFromUrl(char.url),
      name: char.name,
      filmTitles: await fetchFilmsForCharacter(char.films, signal),
    })),
  );
}

export function useCharacters(): UseCharactersReturn {
  const [characters, setCharacters] = useState<CharacterListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [nextUrl, setNextUrl] = useState<string | null>(null);
  const [trigger, setTrigger] = useState(0);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const delay = search.trim().length > 0 ? 350 : 0;
    const timer = setTimeout(() => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setLoading(true);
      setError(null);
      setCharacters([]);
      setNextUrl(null);

      async function load(): Promise<void> {
        try {
          const data = search.trim()
            ? await fetchCharactersBySearch(search.trim(), controller.signal)
            : await fetchCharacters(undefined, controller.signal);

          const items = await resolveItems(data.results, controller.signal);

          if (!controller.signal.aborted) {
            setCharacters(items);
            setNextUrl(data.next);
          }
        } catch (err) {
          if (err instanceof Error && err.name === 'AbortError') return;
          setError(err instanceof Error ? err.message : 'Something went wrong');
        } finally {
          if (!controller.signal.aborted) setLoading(false);
        }
      }

      void load();
    }, delay);

    return () => {
      clearTimeout(timer);
      abortRef.current?.abort();
    };
  }, [search, trigger]);

  const loadMore = (): void => {
    if (loadingMore || !nextUrl) return;

    const controller = new AbortController();
    setLoadingMore(true);

    async function load(): Promise<void> {
      try {
        const data = await fetchCharacters(nextUrl!, controller.signal);
        const items = await resolveItems(data.results, controller.signal);

        if (!controller.signal.aborted) {
          setCharacters((prev) => [...prev, ...items]);
          setNextUrl(data.next);
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        if (!controller.signal.aborted) setLoadingMore(false);
      }
    }

    void load();
  };

  const retry = (): void => setTrigger((t) => t + 1);

  return {
    characters,
    loading,
    loadingMore,
    error,
    search,
    setSearch,
    loadMore,
    hasMore: nextUrl !== null,
    retry,
  };
}
