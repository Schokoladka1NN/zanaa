import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.join(__dirname, "..", "beurteilungen.json");

function ensureFile() {
  if (!fs.existsSync(dataPath)) {
    fs.writeFileSync(dataPath, JSON.stringify({ beurteilungen: [] }, null, 2), "utf8");
  }
}

export function loadBeurteilungen() {
  ensureFile();
  const data = fs.readFileSync(dataPath, "utf8");
  const parsed = JSON.parse(data);
  return parsed.beurteilungen || [];
}

export function saveBeurteilungen(beurteilungen) {
  ensureFile();
  fs.writeFileSync(dataPath, JSON.stringify({ beurteilungen }, null, 2), "utf8");
}
