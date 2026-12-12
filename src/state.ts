import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { cleanInput } from "./repl.js";
import { PokeAPI } from "./poke_api.js";


export type CLICommand= {
  name: string;
  description: string;
  callback: (state: State) => Promise<void>;

};

export type State = {
  commands: Record<string, CLICommand>;
  rl: Interface;
  pokeAPI: PokeAPI;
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
  const pokeAPI = new PokeAPI();
  const state: State = {
    commands: getCommands(),
    rl: rl,
    pokeAPI: pokeAPI,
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
        await cmd.callback(state);
      } catch (error) {
        console.error("Error occurred while executing command:", error);
      }
    }
    
    rl.prompt();
    }); 
    return state;
}