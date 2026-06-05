# Star Wars Explorer

A React Native / Expo app for browsing Star Wars characters using [SWAPI](https://swapi.py4e.com).

## Running the app

```bash
npm install
npx expo start
```

Then open in an iOS simulator, Android emulator, or Expo Go.

## Architecture

```
src/
├── types/swapi.ts          # SWAPI response interfaces
├── api/
│   ├── cache.ts            # In-memory cache (module-level Maps)
│   └── swapi.ts            # All fetch functions
├── hooks/
│   ├── use-characters.ts   # Character list, search, pagination
│   └── use-character-detail.ts
├── components/
│   └── character-row.tsx   # List item component
└── app/
    ├── index.tsx           # Character list screen
    └── character/[id].tsx  # Character detail screen
```

Data flows strictly in one direction: types → cache → api → hooks → screens. The API layer is pure async functions with no React dependencies, making it easy to test or swap out independently.

## Caching

Film and planet data is cached using module-level `Map<string, T>` singletons. These live for the duration of the JS bundle (the app session), so navigating back and forth never re-fetches the same resource. The maps are keyed by SWAPI URL.

The cache lives in `src/api/cache.ts` and is accessed only through typed get/set accessors — `swapi.ts` reads from cache before every fetch and writes to it after.
