export type AreAction = {
  type?: string;
  value?: number;
  price?: number;
};

export function validate(action: AreAction | null | undefined): boolean {
  if (!action) return false;
  if (action.value !== undefined && action.value < 0) return false;
  if (action.type === "trade" && (action.price === undefined || action.price <= 0))
    return false;
  return true;
}

/** Reject extreme heuristic impulse spikes (part5). */
export function validateHeuristicImpulse(E: number[]): boolean {
  const sum = E.reduce((a, b) => a + b, 0);
  return sum <= 8;
}
