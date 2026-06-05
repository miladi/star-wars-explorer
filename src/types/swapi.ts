export interface SwapiList<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface SwapiCharacter {
  name: string;
  gender: string;
  birth_year: string;
  height: string;
  homeworld: string;
  films: string[];
  url: string;
}

export interface SwapiFilm {
  title: string;
  episode_id: number;
  url: string;
}

export interface SwapiPlanet {
  name: string;
  url: string;
}

export interface CharacterListItem {
  id: string;
  name: string;
  filmTitles: string[];
}
