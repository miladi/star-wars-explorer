import { getCachedFilm, getCachedPlanet, setCachedFilm, setCachedPlanet } from '@/api/cache';
import { SwapiCharacter, SwapiFilm, SwapiList, SwapiPlanet } from '@/types/swapi';

const BASE = 'https://swapi.py4e.com/api';

async function get<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json() as Promise<T>;
}

export function extractIdFromUrl(url: string): string {
  const match = url.match(/\/(\d+)\/?$/);
  if (!match) throw new Error(`Could not extract ID from URL: ${url}`);
  return match[1];
}

export async function fetchCharacters(
  url: string = `${BASE}/people/`,
  signal?: AbortSignal,
): Promise<SwapiList<SwapiCharacter>> {
  return get<SwapiList<SwapiCharacter>>(url, signal);
}

export async function fetchCharactersBySearch(
  query: string,
  signal?: AbortSignal,
): Promise<SwapiList<SwapiCharacter>> {
  return get<SwapiList<SwapiCharacter>>(
    `${BASE}/people/?search=${encodeURIComponent(query)}`,
    signal,
  );
}

export async function fetchCharacterById(
  id: string,
  signal?: AbortSignal,
): Promise<SwapiCharacter> {
  return get<SwapiCharacter>(`${BASE}/people/${id}/`, signal);
}

export async function fetchFilm(url: string, signal?: AbortSignal): Promise<SwapiFilm> {
  const cached = getCachedFilm(url);
  if (cached) return cached;

  const film = await get<SwapiFilm>(url, signal);
  setCachedFilm(url, film);
  return film;
}

export async function fetchPlanet(url: string, signal?: AbortSignal): Promise<SwapiPlanet> {
  const cached = getCachedPlanet(url);
  if (cached) return cached;

  const planet = await get<SwapiPlanet>(url, signal);
  setCachedPlanet(url, planet);
  return planet;
}

export async function fetchFilmsForCharacter(
  filmUrls: string[],
  signal?: AbortSignal,
): Promise<string[]> {
  const films = await Promise.all(filmUrls.map((url) => fetchFilm(url, signal)));
  return films.sort((a, b) => a.episode_id - b.episode_id).map((f) => f.title);
}
