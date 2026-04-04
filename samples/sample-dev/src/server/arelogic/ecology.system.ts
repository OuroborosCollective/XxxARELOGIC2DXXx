import { H } from "./worldState";

export function updateTile(tile: {
  resources: number;
  biome?: string;
}): typeof tile {
  tile.resources += (H[0] ?? 0) - (H[6] ?? 0);
  if (tile.resources < 0) tile.biome = "wasteland";
  return tile;
}
