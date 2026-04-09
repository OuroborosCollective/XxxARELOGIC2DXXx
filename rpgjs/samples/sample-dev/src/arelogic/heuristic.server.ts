import { loadState, saveState } from "../persistence/state.store";
import { computeNextH, sanitizeH } from "./heuristic.core";

const saved = loadState();

export let H: number[] = sanitizeH(
  saved?.H?.length === 13 ? saved.H : new Array(13).fill(0)
);

export function updateHeuristics(E: number[]): number[] {
  H = sanitizeH(computeNextH(H, E));
  saveState({ H });
  return H;
}

export function tickHeuristicsIdle(): number[] {
  return updateHeuristics(new Array(13).fill(0));
}
