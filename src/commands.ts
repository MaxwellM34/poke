import { exitCommand } from "./command_exit.js";
import { helpCommand } from "./command_help.js";
import { mapCommand, mapbCommand } from "./command_map.js";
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
    map: {
      name: "map",
      description: "Displays a map of the next locations",
      callback: async (state: State) => mapCommand(state),
    },
    mapb: {
      name: "mapb",
      description: "Displays a map of the previous locations",
      callback: async (state: State) => mapbCommand(state),
    },
  };
}