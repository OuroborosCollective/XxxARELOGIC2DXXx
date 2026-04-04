import fs from "node:fs";
import path from "node:path";

const STATE_FILE = path.join(process.cwd(), "arelogic-state.json");

export const M = [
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

function loadH(): number[] {
  try {
    if (!fs.existsSync(STATE_FILE)) return new Array(13).fill(0);
    const raw = JSON.parse(fs.readFileSync(STATE_FILE, "utf-8")) as { H?: number[] };
    if (!Array.isArray(raw.H) || raw.H.length !== 13) return new Array(13).fill(0);
    return raw.H.map((v) => (typeof v === "number" && Number.isFinite(v) ? v : 0));
  } catch {
    return new Array(13).fill(0);
  }
}

function saveH(H: number[]) {
  fs.writeFileSync(STATE_FILE, JSON.stringify({ H }, null, 2));
}

export let H = loadH();

function clampVector(v: number[], max = 1000) {
  return v.map((x) => {
    if (!Number.isFinite(x)) return 0;
    if (x > max) return max;
    if (x < -max) return -max;
    return x;
  });
}

export function getHVector(): number[] {
  return [...H];
}

export function updateHeuristics(E: number[]) {
  const next = new Array(13).fill(0);
  for (let i = 0; i < 13; i++) {
    for (let j = 0; j < 13; j++) {
      next[i] += M[i][j]! * H[j]!;
    }
    next[i] += E[i] ?? 0;
  }
  H = clampVector(next);
  saveH(H);
  return H;
}
