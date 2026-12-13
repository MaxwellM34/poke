import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { cleanInput } from "./repl.js";
import { PokeAPI } from "./poke_api.js";
import { Pokemon } from "./poke_api.js";

export type CLICommand= {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;

};

export type State = {
  commands: Record<string, CLICommand>;
  rl: Interface;
  pokeAPI: PokeAPI;
  pokedex: Record<string, Pokemon>;
  nextPageURL?: string;
  prevPageURL?: string;
};

export async function initState(): Promise<State> {
    const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  rl.prompt();
  const pokeAPI = new PokeAPI(600_000); // 5 minutes in milliseconds
  const state: State = {
    commands: getCommands(),
    rl: rl,
    pokeAPI: pokeAPI,
    pokedex: {},
    nextPageURL: undefined,
    prevPageURL: undefined,
  };

  rl.on('line', async (line: string) => {
    const tokens = cleanInput(line);
    if (tokens.length > 0) {
      const commands = getCommands();
      const cmd = commands[tokens[0]];
      if (!cmd) {
        console.log(`Unknown command: ${tokens[0]}`);
        return;
      }
      try { 
        await cmd.callback(state, ...tokens.slice(1));
      } catch (error) {
        console.error("Error occurred while executing command:", error);
      }
    }
    
    rl.prompt();
    }); 
    return state;
}