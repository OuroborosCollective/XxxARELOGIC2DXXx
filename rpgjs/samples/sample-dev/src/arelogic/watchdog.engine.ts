export function validate(action: { type?: string; value?: number; price?: number } | null | undefined) {
  if (!action) return false;
  if (action.value !== undefined && action.value < 0) return false;
  if (action.type === "trade" && (action.price === undefined || action.price <= 0)) return false;
  return true;
}

export function validateHeuristicSpike(E: number[], sumMax = 5) {
  const sum = E.reduce((a, b) => a + Math.abs(b), 0);
  return sum <= sumMax;
}
