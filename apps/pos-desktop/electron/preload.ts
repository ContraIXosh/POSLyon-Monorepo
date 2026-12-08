import { contextBridge, ipcRenderer } from 'electron';

export interface PosLyonDesktopApi {
  getTerminalInfo: () => Promise<{
    platform: string;
    sqliteSchemaVersion: number;
  }>;
}

const api: PosLyonDesktopApi = {
  getTerminalInfo: () => ipcRenderer.invoke('poslyon:get-terminal-info'),
};

contextBridge.exposeInMainWorld('poslyonApi', api);
