import { CLICommand } from "./state.js";
import { State } from "./state.js";


export async function exploreCommand(state: State, name: string) {
    if (!name) {
        console.log("Please provide a location name to explore.");
        return;
    }
    
    try {
        const location = await state.pokeAPI.fetchLocation(name);
        console.log(`Exploring location: ${location.name}`);
        for (const encounter of location.pokemon_encounters) {
            console.log(`- ${encounter.pokemon.name}`);
        } 
    } catch (error) {
        console.error(`Error fetching location "${name}":`, error);
    }
}
