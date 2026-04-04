import { H } from "./worldState";

export function computePrice(item: { id?: string } | null | undefined): number {
  const demand = (H[2] ?? 0) + 1;
  const supply = (H[0] ?? 0) + 1;
  return demand / supply;
}
