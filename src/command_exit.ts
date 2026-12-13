import { State } from "./state.js";

export function exitCommand(state: State) {
  console.log("Closing the Pokedex... Goodbye!");
  state.rl.close(); 
  state.pokeAPI.closeCache();

  process.exit(0);
}
