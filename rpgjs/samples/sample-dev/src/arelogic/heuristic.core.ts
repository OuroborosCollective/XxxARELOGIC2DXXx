/** Pure 13-node update: H(t+1) = M·H(t) + E — no I/O (part3–5). */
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
  [0, 0, 0, 0, 0, 0.2, 0, 0, 0, 0, 0, 0.3, 0],
];

export function computeNextH(prev: number[], E: number[]): number[] {
  const next = new Array(13).fill(0);
  for (let i = 0; i < 13; i++) {
    for (let j = 0; j < 13; j++) {
      next[i] += M[i][j]! * prev[j]!;
    }
    next[i] += E[i] ?? 0;
  }
  return next;
}

export function sanitizeH(H: number[]): number[] {
  if (H.some((v) => v == null || Number.isNaN(v))) {
    return new Array(13).fill(0);
  }
  if (H.some((v) => Math.abs(v) > 1e6)) {
    return H.map((v) => v * 0.1);
  }
  return H;
}
