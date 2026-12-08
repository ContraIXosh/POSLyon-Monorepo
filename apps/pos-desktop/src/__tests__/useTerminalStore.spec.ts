import { beforeEach, describe, expect, it } from 'vitest';
import { useTerminalStore } from '../store/useTerminalStore';

describe('useTerminalStore', () => {
  beforeEach(() => {
    useTerminalStore.setState({ sucursalId: null, online: false });
  });

  it('inicia en modo local-first (offline) y permite actualizar estado y sucursal', () => {
    expect(useTerminalStore.getState().online).toBe(false);
    expect(useTerminalStore.getState().sucursalId).toBeNull();

    const sucursalUuid = '550e8400-e29b-41d4-a716-446655440000';
    useTerminalStore.getState().setSucursalId(sucursalUuid);
    useTerminalStore.getState().setOnline(true);

    expect(useTerminalStore.getState().sucursalId).toBe(sucursalUuid);
    expect(useTerminalStore.getState().online).toBe(true);
  });
});
