import { CLICommand } from "./state.js";
import { State } from "./state.js";


export function helpCommand(commands: Record<string, CLICommand>, state: State) {
  console.log(`Welcome to the Pokedex!
Usage:

help: Displays a help message
exit: Exit the Pokedex`);
}