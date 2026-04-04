import type { RpgPlayer } from "@rpgjs/server";
import { mapActionToE } from "./event.mapper";
import { updateHeuristics } from "./heuristic.engine";
import { worldGraph } from "./graph.engine";
import { logEvent } from "./event.log";
import {
  validate,
  validateHeuristicInput,
  type GameAction,
} from "./watchdog.engine";
import { H } from "./worldState";

const moveThrottleMs = 400;
const lastMoveHeuristicAt = new Map<string, number>();

function pushHeuristicToPlayer(player: RpgPlayer): void {
  player.setVariable("arelogic_H", [...H]);
}

export function handlePlayerAction(player: RpgPlayer, action: GameAction): void {
  if (!validate(action)) return;

  if (action.type === "move") {
    const now = Date.now();
    const last = lastMoveHeuristicAt.get(player.id) ?? 0;
    if (now - last < moveThrottleMs) return;
    lastMoveHeuristicAt.set(player.id, now);
  }

  const E = mapActionToE(action.type);
  if (!validateHeuristicInput(E)) return;

  updateHeuristics(E);

  worldGraph.addEdge({
    source: action.playerId ?? player.id,
    target: action.targetId ?? "world",
    type: action.type,
    weight: 1,
  });

  logEvent({ t: Date.now(), ...action });
  pushHeuristicToPlayer(player);
}
