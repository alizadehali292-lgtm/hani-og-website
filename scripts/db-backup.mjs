#!/usr/bin/env node
/**
 * Dump the whole database (Turso/libSQL or a local SQLite file) to a plain SQL
 * file that sqlite3 can restore:
 *
 *   DATABASE_URL=libsql://... TURSO_AUTH_TOKEN=... node scripts/db-backup.mjs out.sql
 *   sqlite3 restored.db < out.sql
 *
 * Why not rely on Turso alone: the free plan only keeps 24 hours of
 * point-in-time restore. The nightly GitHub job (.github/workflows/db-backup.yml)
 * encrypts this file before storing it, because it contains customer data.
 * Only table names and row counts are printed — never row contents.
 */
import { createClient } from "@libsql/client";
import { createWriteStream } from "node:fs";

const out = process.argv[2];
const url = process.env.DATABASE_URL;
if (!out || !url) {
  console.error("Usage: DATABASE_URL=... [TURSO_AUTH_TOKEN=...] node scripts/db-backup.mjs <out.sql>");
  process.exit(1);
}

const db = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN || undefined });

const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
function lit(v) {
  if (v === null || v === undefined) return "NULL";
  if (typeof v === "bigint") return v.toString();
  if (typeof v === "number") return Number.isFinite(v) ? String(v) : "NULL";
  if (typeof v === "boolean") return v ? "1" : "0";
  if (v instanceof ArrayBuffer || ArrayBuffer.isView(v)) {
    return `X'${Buffer.from(v instanceof ArrayBuffer ? v : v.buffer).toString("hex")}'`;
  }
  return `'${String(v).replace(/'/g, "''")}'`;
}

// Skip SQLite/libSQL internals; keep the app's tables incl. _prisma_migrations.
const INTERNAL = /^(sqlite_|_litestream|libsql_|_cf_)/;

const schema = await db.execute(
  "SELECT type, name, tbl_name, sql FROM sqlite_master WHERE sql IS NOT NULL ORDER BY CASE type WHEN 'table' THEN 0 WHEN 'index' THEN 1 ELSE 2 END, name",
);
const objects = schema.rows.filter((r) => !INTERNAL.test(String(r.name)) && !INTERNAL.test(String(r.tbl_name)));
const tables = objects.filter((r) => r.type === "table");

const ws = createWriteStream(out, { encoding: "utf8" });
const write = (s) => new Promise((res) => (ws.write(s) ? res() : ws.once("drain", res)));

await write(`-- Hani Beauty & Hair database backup, ${new Date().toISOString()}\n`);
await write("PRAGMA foreign_keys=OFF;\nBEGIN TRANSACTION;\n");
for (const t of tables) await write(`${t.sql};\n`);

let total = 0;
for (const t of tables) {
  const name = String(t.name);
  const res = await db.execute(`SELECT * FROM ${q(name)}`);
  const cols = res.columns.map(q).join(",");
  for (const row of res.rows) {
    const vals = res.columns.map((c) => lit(row[c])).join(",");
    await write(`INSERT INTO ${q(name)} (${cols}) VALUES (${vals});\n`);
  }
  total += res.rows.length;
  console.error(`  ${name}: ${res.rows.length} rows`);
}
for (const o of objects.filter((r) => r.type !== "table")) await write(`${o.sql};\n`);
await write("COMMIT;\n");
await new Promise((res) => ws.end(res));
console.error(`✓ ${tables.length} tables, ${total} rows → ${out}`);
