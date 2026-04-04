import fs from "node:fs";
import path from "node:path";

const LOG_FILE = path.join(process.cwd(), "arelogic-events.log");

export function logEvent(event: unknown): void {
  try {
    fs.appendFileSync(LOG_FILE, `${JSON.stringify(event)}\n`);
  } catch {
    // ignore logging failures
  }
}
