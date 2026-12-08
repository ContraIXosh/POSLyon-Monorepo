import { UUID_ARTICULO_COMODIN } from '@poslyon/domain-core';
import { useTerminalStore } from './store/useTerminalStore';

export function App() {
  const { online, sucursalId, setOnline } = useTerminalStore();

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem', maxWidth: 640 }}>
      <h1>POSLyon — Terminal POS Local-First</h1>
      <p>Corte 0 verificado: Electron + React + Zustand + SQLite + @poslyon/domain-core.</p>
      <ul>
        <li>
          Estado de red: <strong>{online ? 'ONLINE (Cloud)' : 'OFFLINE (Local-First)'}</strong>
        </li>
        <li>
          Sucursal activa: <code>{sucursalId ?? 'sin asignar'}</code>
        </li>
        <li>
          Artículo Comodín (S-03): <code>{UUID_ARTICULO_COMODIN}</code>
        </li>
      </ul>
      <button type="button" onClick={() => setOnline(!online)}>
        Alternar modo {online ? 'Offline' : 'Online'}
      </button>
    </main>
  );
}
