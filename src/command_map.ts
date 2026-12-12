import { CLICommand } from "./state.js";
import { State } from "./state.js";
import { PokeAPI } from "./poke_api.js";

export async function mapCommand(state: State): Promise<void> {
    const locations = await state.pokeAPI.fetchLocations(state.nextPageURL);
    for (const location of locations.results) {
        console.log(`- ${location.name}`);
    }
    state.nextPageURL = locations.next ?? undefined;
    state.prevPageURL = locations.previous ?? undefined;
}

export async function mapbCommand(state: State): Promise<void> {
    const locations = await state.pokeAPI.fetchLocations(state.prevPageURL);
    console.log("\n");
    for (const location of locations.results) {
        console.log(`- ${location.name}`);
    }
    state.nextPageURL = locations.next ?? undefined;
    state.prevPageURL = locations.previous ?? undefined;
}