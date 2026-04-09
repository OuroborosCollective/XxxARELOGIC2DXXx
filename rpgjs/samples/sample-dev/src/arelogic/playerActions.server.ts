import { logEvent } from "../persistence/event.log";
import { mapActionToE } from "./event.mapper";
import { updateHeuristics } from "./heuristic.server";
import { validate, validateHeuristicImpulse, type AreAction } from "./watchdog.engine";

export function handleArePlayerAction(
  action: AreAction & { playerId?: string }
): boolean {
  if (!validate(action)) return false;

  const E = mapActionToE(action.type ?? "");
  if (!validateHeuristicImpulse(E)) return false;

  logEvent({ t: Date.now(), ...action });
  updateHeuristics(E);
  return true;
}
