import { exitCommand } from "./command_exit.js";
import { helpCommand } from "./command_help.js";
import { CLICommand, State } from "./state.js";

export function getCommands(): State["commands"] {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: async (state: State) => exitCommand(state),
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: async (state: State) => helpCommand(state.commands, state),
    },
  };
}