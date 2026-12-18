export interface D1Result<T = unknown> {
  results: T[];
  success: boolean;
  meta?: {
    duration?: number;
    rows_read?: number;
    rows_written?: number;
    last_row_id?: number;
    changes?: number;
  };
}

export interface D1Response {
  success: boolean;
  meta?: {
    duration?: number;
    changes?: number;
    last_row_id?: number;
  };
}

export interface D1ExecResult {
  count: number;
  duration: number;
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(colName?: string): Promise<T | null>;
  all<T = unknown>(): Promise<D1Result<T>>;
  run<T = unknown>(): Promise<D1Response>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<D1Result<T>[]>;
  exec(query: string): Promise<D1ExecResult>;
}

export interface R2ObjectMetadata {
  key: string;
  size: number;
  etag: string;
  httpMetadata?: {
    contentType?: string;
    contentLanguage?: string;
    contentDisposition?: string;
    cacheControl?: string;
  };
  customMetadata?: Record<string, string>;
  uploaded: Date;
}

export interface R2Bucket {
  put(
    key: string,
    value: ReadableStream | ArrayBuffer | ArrayBufferView | string | Blob,
    options?: {
      httpMetadata?: { contentType?: string };
      customMetadata?: Record<string, string>;
    }
  ): Promise<R2ObjectMetadata>;
  get(key: string): Promise<{
    body: ReadableStream | null;
    arrayBuffer: () => Promise<ArrayBuffer>;
    text: () => Promise<string>;
    httpMetadata?: { contentType?: string };
    size: number;
  } | null>;
  delete(key: string | string[]): Promise<void>;
  list(options?: { prefix?: string; limit?: number }): Promise<{
    objects: R2ObjectMetadata[];
    truncated: boolean;
  }>;
}

export interface CloudflareEnv {
  DB: D1Database;
  STORAGE: R2Bucket;
  SITE_URL?: string;
  R2_PUBLIC_URL?: string;
  ENVIRONMENT?: string;
}
