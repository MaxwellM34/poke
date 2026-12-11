// repl.js actually refers to repl.ts
import { getCommands } from "./commands.js"; 
import { CLICommand, initState, State} from "./state.js"; 

function main() {
  initState();
  
}

main();