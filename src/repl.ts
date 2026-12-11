import { createInterface } from "node:readline";
import { getCommands } from "./commands.js";

export function cleanInput(input: string): string[] {
  return input.split(/\s+/).filter(token => token.length > 0).map(token => token.toLowerCase());
}