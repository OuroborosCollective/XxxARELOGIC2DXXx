export type GameAction = {
  type: string;
  value?: number;
  price?: number;
  playerId?: string;
  targetId?: string;
};

export function validate(action: GameAction | null | undefined): boolean {
  if (!action || typeof action.type !== "string") return false;
  if (action.value !== undefined && action.value < 0) return false;
  if (action.type === "trade" && (action.price === undefined || action.price <= 0))
    return false;
  return true;
}

/** Reject extreme one-shot E vector spikes */
export function validateHeuristicInput(E: number[]): boolean {
  const sum = E.reduce((a, b) => a + b, 0);
  return sum <= 5;
}
