import { State } from "./state.js";

export function pokedexCommand(state: State) {
  const pokedexEntries = Object.entries(state.pokedex);
  if (pokedexEntries.length === 0) {
    console.log("Your Pokedex is empty. Explore locations to discover Pokémon!");
    return;
  }

  console.log("Your Pokedex:");
    for (const [name, pokemon] of pokedexEntries) {
        console.log(`- ${name}`);
    } 
}