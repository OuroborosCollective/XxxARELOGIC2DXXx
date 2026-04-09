import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOG = path.join(__dirname, "../../.arelogic-events.log");

export function logEvent(event: unknown): void {
  fs.appendFileSync(LOG, `${JSON.stringify(event)}\n`, "utf-8");
}
