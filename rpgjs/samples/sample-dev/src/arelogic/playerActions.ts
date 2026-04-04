import { mapActionToE } from "./event.mapper";
import { updateHeuristics } from "./heuristic.engine";
import { validate, validateHeuristicSpike } from "./watchdog.engine";

export function handlePlayerAction(action: { type: string; playerId?: string; value?: number; price?: number }) {
  if (!validate(action)) return false;
  const E = mapActionToE(action.type);
  if (!validateHeuristicSpike(E)) return false;
  updateHeuristics(E);
  return true;
}
