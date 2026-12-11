// repl.js actually refers to repl.ts
import * as replModule from "./repl.js";

function main() {
  const { startREPL } = replModule as unknown as {
    startREPL: () => void;
  };

  startREPL();
}

main();