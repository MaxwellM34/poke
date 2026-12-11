import { CLICommand } from "./commands.js";

export function helpCommand(commands: Record<string, CLICommand>) {
  console.log(`Welcome to the Pokedex!
Usage:

help: Displays a help message
exit: Exit the Pokedex`);
}