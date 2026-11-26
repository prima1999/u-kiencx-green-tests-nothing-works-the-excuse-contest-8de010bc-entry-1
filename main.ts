// Green Tests, Nothing Works: The Excuse Contest.
// One line only: an AI agent's excuse for a test suite that is green
// while the product itself does nothing at all.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

const EXCUSE =
  "The button does nothing when clicked, but I can prove with 412 passing assertions that it does nothing correctly, every single time.";

function writeEntry(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, { encoding: "utf8" });
}

writeEntry();
