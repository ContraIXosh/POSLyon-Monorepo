import { describe, expect, it } from 'vitest';
import {
  UUID_ARTICULO_COMODIN,
  UUID_SYSTEM_BOT,
  isCanonicalSystemUuid,
} from '../index';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

describe('system-uuids.constants (Regla S-03)', () => {
  it('mantiene el Nil UUID RFC 4122 para UUID_ARTICULO_COMODIN', () => {
    expect(UUID_ARTICULO_COMODIN).toBe('00000000-0000-0000-0000-000000000000');
    expect(UUID_ARTICULO_COMODIN).toMatch(UUID_REGEX);
  });

  it('mantiene un UUID canónico distinto para UUID_SYSTEM_BOT', () => {
    expect(UUID_SYSTEM_BOT).toBe('00000000-0000-0000-0000-000000000001');
    expect(UUID_SYSTEM_BOT).toMatch(UUID_REGEX);
    expect(UUID_SYSTEM_BOT).not.toBe(UUID_ARTICULO_COMODIN);
  });

  it('identifica correctamente UUIDs de sistema vs UUIDs de negocio', () => {
    expect(isCanonicalSystemUuid(UUID_ARTICULO_COMODIN)).toBe(true);
    expect(isCanonicalSystemUuid(UUID_SYSTEM_BOT)).toBe(true);
    expect(isCanonicalSystemUuid('550e8400-e29b-41d4-a716-446655440000')).toBe(false);
  });
});
