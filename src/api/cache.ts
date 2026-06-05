import { SwapiFilm, SwapiPlanet } from '@/types/swapi';

const filmCache = new Map<string, SwapiFilm>();
const planetCache = new Map<string, SwapiPlanet>();

export function getCachedFilm(url: string): SwapiFilm | undefined {
  return filmCache.get(url);
}

export function setCachedFilm(url: string, film: SwapiFilm): void {
  filmCache.set(url, film);
}

export function getCachedPlanet(url: string): SwapiPlanet | undefined {
  return planetCache.get(url);
}

export function setCachedPlanet(url: string, planet: SwapiPlanet): void {
  planetCache.set(url, planet);
}
