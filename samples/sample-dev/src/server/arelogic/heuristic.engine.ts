import { H, persist } from "./worldState";

/** 13×13 influence matrix M (rows affect columns propagation in update) */
export const M: number[][] = [
  [0, 0.2, 0.3, 0, 0, 0, 0.5, 0, 0, 0, 0, 0, 0],
  [0.1, 0, 0.2, 0.2, 0, 0.1, 0, 0, 0, 0, 0, 0, 0],
  [0.2, 0.1, 0, 0.3, 0.2, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0.2, 0.3, 0, 0.3, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0.2, 0.3, 0, 0.2, 0, 0, 0.1, 0, 0, 0, 0],
  [0, 0.1, 0, 0, 0.2, 0, 0, 0.3, 0, 0, 0, 0, 0.2],
  [0.3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0.3, 0, 0, 0.3, 0, 0, 0.2, 0],
  [0, 0, 0, 0, 0.2, 0, 0, 0.3, 0, 0.3, 0.2, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0.3, 0, 0.3, 0.2, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0.2, 0.3, 0, 0.3, 0],
  [0, 0, 0, 0, 0, 0, 0, 0.2, 0, 0.2, 0.3, 0, 0.3],
  [0, 0, 0, 0, 0, 0.2, 0, 0, 0, 0, 0, 0, 0.3],
];

function clampVector(vec: number[]): number[] {
  return vec.map((v) => {
    if (!Number.isFinite(v)) return 0;
    if (v > 1000) return v * 0.1;
    if (v < -1000) return v * 0.1;
    return v;
  });
}

/** H(t+1) = M * H(t) + E(t) */
export function updateHeuristics(E: number[]): number[] {
  const next = new Array(13).fill(0);
  for (let i = 0; i < 13; i++) {
    for (let j = 0; j < 13; j++) {
      next[i] += M[i]![j]! * H[j]!;
    }
    next[i] += E[i] ?? 0;
  }
  const safe = clampVector(next);
  for (let i = 0; i < 13; i++) H[i] = safe[i]!;
  persist();
  return H;
}
