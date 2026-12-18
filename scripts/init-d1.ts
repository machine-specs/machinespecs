import { Database } from "bun:sqlite";
import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, "machinespecs-d1.sqlite");
console.log(`Initializing Cloudflare D1 SQLite database at: ${dbPath}`);

const db = new Database(dbPath);
db.run("PRAGMA foreign_keys = ON;");

const migrationsDir = path.join(process.cwd(), "migrations");
const migrationFiles = fs
  .readdirSync(migrationsDir)
  .filter((f) => f.endsWith(".sql"))
  .sort();

for (const file of migrationFiles) {
  const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");
  db.run(sql);
  console.log(`Applied ${file}`);
}

// Verification count
const catCount = db.query("SELECT COUNT(*) as count FROM categories").get() as { count: number };
const modCount = db.query("SELECT COUNT(*) as count FROM equipment_models").get() as { count: number };
const conCount = db.query("SELECT COUNT(*) as count FROM consumables").get() as { count: number };

console.log(`D1 verification: ${catCount.count} categories, ${modCount.count} equipment models, ${conCount.count} consumables active!`);

db.close();
