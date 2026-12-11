import readline, { createInterface } from "node:readline";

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
      console.log('Your command was:', tokens[0]);
      
    }
    rl.prompt();
  });
 
}

