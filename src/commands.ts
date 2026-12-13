import { exitCommand } from "./command_exit.js";
import { helpCommand } from "./command_help.js";
import { mapCommand, mapbCommand } from "./command_map.js";
import { CLICommand, State } from "./state.js";
import { exploreCommand } from "./command_explore.js";
import { catchCommand } from "./command_catch.js";
import { inspectCommand } from "./command_inspect.js";
import { pokedexCommand } from "./command_pokedex.js";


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
    explore: {
        name: "explore",
        description: "Explore a specific location",
        callback: async (state: State, ...args: string[]): Promise<void> =>{
            await exploreCommand(state, args[0] ?? "");
        },
    },
    catch: {
        name: "catch",
        description: "Catch a specific Pokemon",
        callback: async (state: State, ...args: string[]): Promise<void> =>{
            await catchCommand(state, args[0] ?? "");
        },
    },
    inspect: {
        name: "inspect",
        description: "Inspect a specific Pokemon in your Pokedex",
        callback: async (state: State, ...args: string[]): Promise<void> =>{
            inspectCommand(state, args[0] ?? "");
        },
    }, 
    pokedex: {
        name: "pokedex",
        description: "Displays the list of caught Pokemon",
        callback: async (state: State): Promise<void> =>{
            pokedexCommand(state);
        },
    },
  };
}