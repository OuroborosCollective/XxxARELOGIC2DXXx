import { loadState } from "../persistence/state.store";
import { tickHeuristicsIdle } from "./heuristic.server";

const TICK_MS = 1000;

export function startAreLogicServerLoop(): void {
  const state = loadState();
  if (state?.H) {
    console.log("[arelogic] Loaded persistent H (first 3):", state.H.slice(0, 3));
  } else {
    console.log("[arelogic] No prior state; starting H at 0");
  }

  const timer = setInterval(() => {
    tickHeuristicsIdle();
  }, TICK_MS);
  // Do not keep Node alive (vite build / one-off tooling would hang otherwise)
  (timer as NodeJS.Timeout).unref?.();
}

export { handleArePlayerAction } from "./playerActions.server";
