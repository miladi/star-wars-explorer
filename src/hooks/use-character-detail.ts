import { useEffect, useState } from 'react';

import { fetchCharacterById, fetchPlanet } from '@/api/swapi';
import { SwapiCharacter } from '@/types/swapi';

interface UseCharacterDetailReturn {
  character: SwapiCharacter | null;
  homeworldName: string | null;
  loading: boolean;
  error: string | null;
}

export function useCharacterDetail(id: string): UseCharacterDetailReturn {
  const [character, setCharacter] = useState<SwapiCharacter | null>(null);
  const [homeworldName, setHomeworldName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load(): Promise<void> {
      setLoading(true);
      setError(null);

      try {
        const char = await fetchCharacterById(id, controller.signal);
        setCharacter(char);

        const planet = await fetchPlanet(char.homeworld, controller.signal);
        setHomeworldName(planet.name);
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void load();
    return () => controller.abort();
  }, [id]);

  return { character, homeworldName, loading, error };
}
