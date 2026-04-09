import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.join(__dirname, "../../.arelogic-state.json");

export type PersistedState = {
  H?: number[];
};

export function saveState(state: PersistedState): void {
  fs.writeFileSync(FILE, JSON.stringify(state, null, 2), "utf-8");
}

export function loadState(): PersistedState | null {
  if (!fs.existsSync(FILE)) return null;
  return JSON.parse(fs.readFileSync(FILE, "utf-8")) as PersistedState;
}
