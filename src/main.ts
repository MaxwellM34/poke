// repl.js actually refers to repl.ts
import { startREPL } from "./repl.js";
import { getCommands } from "./commands.js";

function main() {
  const commands = getCommands();
  const cmd = commands["help"];
  startREPL();
}

main();