import { CLICommand } from "./state.js";
import { State } from "./state.js";

export async function catchCommand(state: State, name: string) {
    if (!name) {
        console.log("Please provide a Pokémon name to catch.");
        return;
    }
    console.log(`Throwing a Pokeball at ${name}...`);
    try {
        const pokemon = await state.pokeAPI.fetchPokemon(name);
        state.pokedex[pokemon.name] = pokemon;
        const catchChance = Math.min(0.95, 100 / (100 + pokemon.base_experience));
        const isCaught = Math.random() < catchChance;   
        if (!isCaught) {
            console.log(`You failed to catch the ${pokemon.name}.`);
            return;
        }
        console.log(`You caught a ${pokemon.name}!`);
    } catch (error) {
        console.error(`Error fetching Pokémon "${name}":`, error);
    }
}