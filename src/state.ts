import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { cleanInput } from "./repl.js";


export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => void;
};

export type State = {
  commands: Record<string, CLICommand>;
  rl: Interface;
};

export function initState(): State {
    const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  rl.prompt();

  rl.on('line', (line: string) => {
    const tokens = cleanInput(line);
    if (tokens.length > 0) {
      const commands = getCommands();
      const cmd = commands[tokens[0]];
      try { 
        cmd.callback({ commands, rl });
      } catch (error) {
        console.error("Error occurred while executing command:", error);
      }
    }
    
    rl.prompt();
    }); 
    return {
      commands: getCommands(),
      rl: rl,
    };
}