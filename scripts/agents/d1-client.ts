import { Database } from "bun:sqlite";
import fs from "node:fs";
import path from "node:path";

export interface D1Client {
  isRemote: boolean;
  databaseId: string | null;
  queryAll<T = Record<string, any>>(sql: string, params?: unknown[]): Promise<T[]>;
  queryFirst<T = Record<string, any>>(sql: string, params?: unknown[]): Promise<T | null>;
}

function readDatabaseIdFromWrangler(): string | null {
  try {
    const wranglerPath = path.resolve(process.cwd(), "wrangler.json");
    if (!fs.existsSync(wranglerPath)) return null;
    const parsed = JSON.parse(fs.readFileSync(wranglerPath, "utf8"));
    return parsed?.d1_databases?.[0]?.database_id || null;
  } catch {
    return null;
  }
}

/**
 * Creates a read-capable D1 client that prefers live remote Cloudflare D1
 * when CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN are present (unless --local-only),
 * falling back to local data/machinespecs-d1.sqlite.
 */
export function createRunnerD1Client(options: { localOnly?: boolean } = {}): D1Client {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID || "";
  const apiToken = process.env.CLOUDFLARE_API_TOKEN || "";
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID || readDatabaseIdFromWrangler();

  if (!options.localOnly && accountId && apiToken && databaseId) {
    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`;

    const queryAll = async <T = Record<string, any>>(
      sql: string,
      params: unknown[] = []
    ): Promise<T[]> => {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ sql, params }),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Cloudflare D1 API ${res.status}: ${text.slice(0, 300)}`);
      }
      const json = (await res.json()) as any;
      if (!json?.success) {
        throw new Error(`Cloudflare D1 API query error: ${JSON.stringify(json?.errors || json)}`);
      }
      return (json.result?.[0]?.results || []) as T[];
    };

    return {
      isRemote: true,
      databaseId,
      queryAll,
      queryFirst: async <T = Record<string, any>>(sql: string, params: unknown[] = []) => {
        const rows = await queryAll<T>(sql, params);
        return rows[0] || null;
      },
    };
  }

  const dbPath = path.resolve(process.cwd(), "data", "machinespecs-d1.sqlite");
  const queryAll = async <T = Record<string, any>>(
    sql: string,
    params: unknown[] = []
  ): Promise<T[]> => {
    if (!fs.existsSync(dbPath)) return [];
    const db = new Database(dbPath, { readonly: true });
    try {
      return db.query(sql).all(...(params as any[])) as T[];
    } finally {
      db.close();
    }
  };

  return {
    isRemote: false,
    databaseId,
    queryAll,
    queryFirst: async <T = Record<string, any>>(sql: string, params: unknown[] = []) => {
      const rows = await queryAll<T>(sql, params);
      return rows[0] || null;
    },
  };
}
