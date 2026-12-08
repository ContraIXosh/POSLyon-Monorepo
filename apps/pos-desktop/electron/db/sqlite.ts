import Database from 'better-sqlite3';

export type LocalDatabase = Database.Database;

export const LOCAL_SCHEMA_VERSION = 1;

/**
 * Abre la base SQLite local-first con PRAGMAs optimizados para POS:
 * - journal_mode = WAL (lecturas/escrituras concurrentes sin bloqueos de caja)
 * - synchronous = NORMAL (balance seguridad/latencia en microsegundos)
 * - foreign_keys = ON (integridad referencial estricta)
 */
export function openLocalDatabase(dbPath: string): LocalDatabase {
  const db = new Database(dbPath);

  if (dbPath !== ':memory:') {
    db.pragma('journal_mode = WAL');
  }
  db.pragma('synchronous = NORMAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS _poslyon_meta (
      clave TEXT PRIMARY KEY,
      valor TEXT NOT NULL,
      updated_at_utc TEXT NOT NULL
    );
  `);

  const nowUtc = new Date().toISOString();
  db.prepare(
    `
    INSERT INTO _poslyon_meta (clave, valor, updated_at_utc)
    VALUES ('schema_version', ?, ?)
    ON CONFLICT(clave) DO NOTHING;
    `,
  ).run(String(LOCAL_SCHEMA_VERSION), nowUtc);

  return db;
}

export function getLocalSchemaVersion(db: LocalDatabase): number {
  const row = db
    .prepare(`SELECT valor FROM _poslyon_meta WHERE clave = 'schema_version'`)
    .get() as { valor: string } | undefined;

  return row ? Number(row.valor) : 0;
}
