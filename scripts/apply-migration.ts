import { Database } from "bun:sqlite";
import fs from "fs";
import path from "path";

const target = process.argv[2];
if (!target) {
  console.error("Usage: bun scripts/apply-migration.ts <migration-file.sql>");
  process.exit(1);
}

const resolved = path.resolve(process.cwd(), target);
if (!fs.existsSync(resolved)) {
  console.error(`Migration file not found: ${resolved}`);
  process.exit(1);
}

const dbPath = path.resolve(process.cwd(), "data", "machinespecs-d1.sqlite");
const db = new Database(dbPath);
db.run("PRAGMA foreign_keys = ON;");

const sql = fs.readFileSync(resolved, "utf8");
db.run(sql);

const tables = db
  .query("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")
  .all() as Array<{ name: string }>;

console.log(`Applied ${path.basename(resolved)} -> ${tables.map((t) => t.name).join(", ")}`);
db.close();
