import { State } from "./state.js";

export function inspectCommand(state: State, name: string) {
    if (!name) {
        console.log("Please provide a Pokémon name to inspect.");
        return;
    }
    
    const pokemon = state.pokedex[name.toLowerCase()];
    if (!pokemon) {
        console.log(`Pokémon "${name}" not found in the Pokedex.`);
        return;
    }
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log(`Stats:`);
    for (const stat of pokemon.stats) {
        console.log(`  - ${stat.stat.name}: ${stat.base_stat}`);
    }
    console.log(`Types:`);
    for (const type of pokemon.types) {
        console.log(`  - ${type.type.name}`);
    }
}