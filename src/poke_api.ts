import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #interval: number;
  #cache: Cache;

  constructor(interval: number) {
    this.#interval = interval;
    this.#cache = new Cache(interval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    if (pageURL) {
      const cached = this.#cache.get<ShallowLocations>(pageURL);
      if (cached) {
        console.log(`Using cached data for ${pageURL}`);
        return cached;
      }
    }
    console.log(`Fetching data from ${pageURL || `${PokeAPI.baseURL}/location-area`}`);
    const response = await fetch(pageURL || `${PokeAPI.baseURL}/location-area`);
    const data = await response.json();
    if (pageURL) {
      this.#cache.add(pageURL, data);
    }
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const cached = this.#cache.get<Location>(locationName);
    if (cached) {
      console.log(`Using cached data for ${locationName}`);
      return cached;
    }
    console.log(`Fetching data from ${PokeAPI.baseURL}/location-area/${locationName}`);
    const response = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`);
    const data = await response.json();
    this.#cache.add(locationName, data);
    return data;
  }
  closeCache() {
    this.#cache.stopReapLoop();
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const cached = this.#cache.get<Pokemon>(pokemonName);
    if (cached) {
      console.log(`Using cached data for ${pokemonName}`);
      return cached;
    }
    console.log(`Fetching data from ${PokeAPI.baseURL}/pokemon/${pokemonName}`);
    const response = await fetch(`${PokeAPI.baseURL}/pokemon/${pokemonName}`);
    const data = await response.json();
    this.#cache.add(pokemonName, data);
    return data;
  }
}

export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: Location[];    
};

export type Location = {
    name: string;
    url: string;
    pokemon_encounters: {
        pokemon: {
            name: string;
            url: string;
        };
    }[];
};

export type Pokemon = {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    weight: number;
    stats: {
        base_stat: number;
        stat: {
            name: string;
        };
    }[];
    types: {
        type: {
            name: string;
        };
    }[];
};
