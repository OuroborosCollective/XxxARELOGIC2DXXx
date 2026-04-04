/** Map high-level action types to 13-dim heuristic input E (from design JSON). */
const MAP: Record<string, number[]> = {
  move: [0, 0, 0.1, 0.1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  harvest: [0.5, 0.2, 0, 0, 0, 0, 0.3, 0, 0, 0, 0, 0, 0],
  craft: [0, 0.5, 0.1, 0, 0, 0.2, 0, 0.1, 0, 0, 0, 0, 0.2],
  trade: [0, 0, 0.3, 0.5, 0.2, 0, 0, 0, 0, 0, 0, 0, 0],
  combat: [0, 0.1, 0.2, 0.2, 0, 0, 0, 0, 0.2, 0, 0, 0, 0],
  loot: [0.2, 0, 0.3, 0.1, 0.2, 0, 0.1, 0, 0, 0, 0, 0, 0],
  discover: [0, 0, 0, 0, 0, 0.5, 0, 0.5, 0, 0.2, 0, 0, 0.3],
  social: [0, 0, 0.2, 0.2, 0.1, 0, 0, 0.2, 0.5, 0.3, 0.3, 0, 0],
  govern: [0, 0, 0, 0, 0.2, 0, 0, 0, 0.3, 0.2, 0.8, 0.2, 0],
  explore: [0.2, 0, 0, 0.1, 0, 0.3, 0.1, 0.2, 0, 0.1, 0, 0.3, 0.2],
};

export function mapActionToE(actionType: string): number[] {
  return MAP[actionType] ? [...MAP[actionType]!] : new Array(13).fill(0);
}
