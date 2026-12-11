export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const response = await fetch(pageURL || `${PokeAPI.baseURL}/location`);
    return response.json();
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const response = await fetch(`${PokeAPI.baseURL}/location/${locationName}`);
    return response.json();
  }
}

export type ShallowLocations = {
    count: number;
};

export type Location = {
    name: string;
    url: string;
};