import { create } from 'zustand';

export interface TerminalState {
  sucursalId: string | null;
  online: boolean;
  setSucursalId: (sucursalId: string | null) => void;
  setOnline: (online: boolean) => void;
}

export const useTerminalStore = create<TerminalState>((set) => ({
  sucursalId: null,
  online: false,
  setSucursalId: (sucursalId) => set({ sucursalId }),
  setOnline: (online) => set({ online }),
}));
