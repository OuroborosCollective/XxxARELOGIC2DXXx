import { graphEdges, graphNodes, persist } from "./worldState";

export type GraphEdge = {
  source: string;
  target: string;
  type: string;
  weight: number;
  timestamp?: number;
};

export class Graph {
  addNode(n: { id: string } & Record<string, unknown>): void {
    graphNodes.set(n.id, n);
    persist();
  }

  addEdge(e: GraphEdge): void {
    graphEdges.push({
      ...e,
      timestamp: e.timestamp ?? Date.now(),
    });
    persist();
  }

  relations(id: string): GraphEdge[] {
    return graphEdges.filter(
      (edge) =>
        typeof edge === "object" &&
        edge !== null &&
        ((edge as GraphEdge).source === id || (edge as GraphEdge).target === id)
    ) as GraphEdge[];
  }

  value(id: string): number {
    return this.relations(id).reduce((s, e) => s + (e.weight || 0), 0);
  }
}

export const worldGraph = new Graph();
