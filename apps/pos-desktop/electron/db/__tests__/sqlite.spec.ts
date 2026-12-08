import { describe, expect, it } from 'vitest';
import {
  getLocalSchemaVersion,
  LOCAL_SCHEMA_VERSION,
  openLocalDatabase,
} from '../sqlite';

describe('SQLite local-first bootstrap', () => {
  it('inicializa _poslyon_meta en memoria con foreign_keys activo y versión de esquema', () => {
    const db = openLocalDatabase(':memory:');
    try {
      const fk = db.pragma('foreign_keys', { simple: true });
      expect(fk).toBe(1);
      expect(getLocalSchemaVersion(db)).toBe(LOCAL_SCHEMA_VERSION);
    } finally {
      db.close();
    }
  });
});
