/** Client-safe exports (no Node fs). Use `./serverIntegration` only from server bundle. */
export { M, computeNextH, sanitizeH } from "./heuristic.core";
export { mapActionToE } from "./event.mapper";
