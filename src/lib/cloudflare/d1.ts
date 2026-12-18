import path from "path";
import fs from "fs";
import { createRequire } from "module";
import { D1Database, D1PreparedStatement, D1Result, D1Response } from "./types";
import { getCloudflareContext } from "@opennextjs/cloudflare";

interface SqliteAdapter {
  query(sql: string): {
    all(...params: unknown[]): any[];
    get(...params: unknown[]): any;
    run(...params: unknown[]): { changes?: number; lastInsertRowid?: number };
  };
  run(sql: string, params?: unknown[]): { changes?: number; lastInsertRowid?: number };
  exec(sql: string): void;
}

let localDbInstance: SqliteAdapter | null = null;

function getReq(): NodeRequire | null {
  try {
    if (typeof require !== "undefined") return require;
    return createRequire(import.meta.url);
  } catch {
    try {
      return createRequire(process.cwd());
    } catch {
      return null;
    }
  }
}

function getLocalSqliteDb(): SqliteAdapter {
  if (localDbInstance) return localDbInstance;

  const dbPath = path.join(process.cwd(), "data", "machinespecs-d1.sqlite");
  if (!fs.existsSync(dbPath)) {
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }

  const req = getReq();

  // 1. Try Bun built-in SQLite
  if (req) {
    try {
      const bunModule = ["bun", "sqlite"].join(":");
      const { Database } = req(bunModule);
      const db = new Database(dbPath);
      db.run("PRAGMA foreign_keys = ON;");

      localDbInstance = {
        query: (sql: string) => {
          const stmt = db.query(sql);
          return {
            all: (...params: unknown[]) => stmt.all(...params),
            get: (...params: unknown[]) => stmt.get(...params),
            run: (...params: unknown[]) => stmt.run(...params),
          };
        },
        run: (sql: string, params: unknown[] = []) => db.run(sql, params),
        exec: (sql: string) => db.run(sql),
      };
      return localDbInstance;
    } catch {
      // Bun SQLite not available
    }

    // 2. Try Node.js built-in SQLite (DatabaseSync)
    try {
      const nodeModule = ["node", "sqlite"].join(":");
      const { DatabaseSync } = req(nodeModule);
      const db = new DatabaseSync(dbPath);
      db.exec("PRAGMA foreign_keys = ON;");

      localDbInstance = {
        query: (sql: string) => {
          const stmt = db.prepare(sql);
          return {
            all: (...params: unknown[]) => stmt.all(...params),
            get: (...params: unknown[]) => stmt.get(...params),
            run: (...params: unknown[]) => stmt.run(...params),
          };
        },
        run: (sql: string, params: unknown[] = []) => db.prepare(sql).run(...params),
        exec: (sql: string) => db.exec(sql),
      };
      return localDbInstance;
    } catch {
      // Node SQLite not available
    }
  }

  // 3. Fallback dummy adapter for build/static analysis so it never crashes
  localDbInstance = {
    query: () => ({
      all: () => [],
      get: () => null,
      run: () => ({ changes: 0, lastInsertRowid: 0 }),
    }),
    run: () => ({ changes: 0, lastInsertRowid: 0 }),
    exec: () => {},
  };
  return localDbInstance;
}

class LocalD1PreparedStatement implements D1PreparedStatement {
  private query: string;
  private params: unknown[] = [];

  constructor(query: string) {
    this.query = query;
  }

  bind(...values: unknown[]): D1PreparedStatement {
    this.params = values;
    return this;
  }

  async first<T = unknown>(colName?: string): Promise<T | null> {
    try {
      const db = getLocalSqliteDb();
      const stmt = db.query(this.query);
      const row = stmt.get(...this.params);
      if (!row) return null;
      if (colName) return (row as Record<string, any>)[colName] as T;
      return row as T;
    } catch {
      return null;
    }
  }

  async all<T = unknown>(): Promise<D1Result<T>> {
    try {
      const db = getLocalSqliteDb();
      const stmt = db.query(this.query);
      const results = stmt.all(...this.params) as T[];
      return {
        results: results || [],
        success: true,
        meta: {
          duration: 1,
          rows_read: results?.length || 0,
        },
      };
    } catch {
      return {
        results: [],
        success: false,
        meta: { duration: 0, rows_read: 0 },
      };
    }
  }

  async run<T = unknown>(): Promise<D1Response> {
    try {
      const db = getLocalSqliteDb();
      const res = db.run(this.query, this.params);
      return {
        success: true,
        meta: {
          changes: res?.changes || 1,
          last_row_id: res?.lastInsertRowid || 0,
        },
      };
    } catch {
      return {
        success: false,
        meta: { changes: 0, last_row_id: 0 },
      };
    }
  }
}

class LocalD1Database implements D1Database {
  prepare(query: string): D1PreparedStatement {
    return new LocalD1PreparedStatement(query);
  }

  async batch<T = unknown>(statements: D1PreparedStatement[]): Promise<D1Result<T>[]> {
    const results: D1Result<T>[] = [];
    for (const stmt of statements) {
      const res = await stmt.all<T>();
      results.push(res);
    }
    return results;
  }

  async exec(query: string) {
    try {
      const db = getLocalSqliteDb();
      db.exec(query);
      return { count: 1, duration: 1 };
    } catch {
      return { count: 0, duration: 0 };
    }
  }
}

const localD1 = new LocalD1Database();

export function getD1(): D1Database {
  // First, check OpenNext Cloudflare Context
  try {
    const ctx = getCloudflareContext();
    const env = ctx?.env as any;
    if (env?.DB && typeof env.DB.prepare === "function") {
      return env.DB as D1Database;
    }
  } catch {
    // OpenNext context not available (e.g. during build or local bun dev)
  }

  // Second, check global bindings
  const globalEnv = (globalThis as any).process?.env?.DB || (globalThis as any).DB;
  if (globalEnv && typeof globalEnv.prepare === "function") {
    return globalEnv as D1Database;
  }

  return localD1;
}
