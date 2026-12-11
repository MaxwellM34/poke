import { createInterface } from "node:readline";
import { getCommands } from "./commands.js";

export function cleanInput(input: string): string[] {
  return input.split(/\s+/).filter(token => token.length > 0).map(token => token.toLowerCase());
}

export function startREPL() {
  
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
      const cmd = commands[tokens[0] ];
      try { 
        cmd.callback(commands);
      } catch (error) {
        console.error("Error occurred while executing command:", error);
      }
    }
    
    rl.prompt();
  });
 
}

