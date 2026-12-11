import { State } from "./state.js";

export function exitCommand(state: State) {
  console.log("Closing the Pokedex... Goodbye!");
  state.rl.close(); 
  process.exit(0);
}