import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// users.json in backend/ einlesen
const dataPath = path.join(__dirname, "..", "users.json");

export function loadUsers() {
  const data = fs.readFileSync(dataPath, "utf8");
  return JSON.parse(data).users;
}

export function saveUsers(users) {
  fs.writeFileSync(
    dataPath,
    JSON.stringify({ users }, null, 2),
    "utf8"
  );
}
