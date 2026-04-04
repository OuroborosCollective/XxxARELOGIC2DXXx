import fs from "node:fs";
import path from "node:path";

const STATE_FILE = path.join(process.cwd(), "arelogic-state.json");

export type PersistedGraph = {
  nodes: [string, unknown][];
  edges: unknown[];
};

export type PersistedSnapshot = {
  H: number[];
  graph?: PersistedGraph;
};

export let H: number[] = new Array(13).fill(0);
export const graphNodes = new Map<string, unknown>();
export const graphEdges: unknown[] = [];

export function loadPersisted(): void {
  if (!fs.existsSync(STATE_FILE)) return;
  try {
    const raw = fs.readFileSync(STATE_FILE, "utf-8");
    const data = JSON.parse(raw) as PersistedSnapshot;
    if (Array.isArray(data.H) && data.H.length === 13) {
      H = data.H.map((v) => (typeof v === "number" && !Number.isNaN(v) ? v : 0));
    }
    graphNodes.clear();
    graphEdges.length = 0;
    if (data.graph?.nodes?.length) {
      for (const [id, n] of data.graph.nodes) {
        graphNodes.set(String(id), n);
      }
    }
    if (Array.isArray(data.graph?.edges)) {
      graphEdges.push(...data.graph!.edges);
    }
  } catch {
    // ignore corrupt file on boot
  }
}

export function persist(): void {
  const snapshot: PersistedSnapshot = {
    H: [...H],
    graph: {
      nodes: [...graphNodes.entries()],
      edges: [...graphEdges],
    },
  };
  fs.writeFileSync(STATE_FILE, JSON.stringify(snapshot, null, 2));
}
