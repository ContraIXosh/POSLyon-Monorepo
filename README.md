# POSLyon Monorepo

Sistema de Punto de Venta (POS) híbrido **Local-First + Cloud**, construido con **TypeScript**, **pnpm workspaces**, metodología **ODD (Outcome-Driven Development)** y **Cortes Verticales**.

> **Fuente de verdad funcional:** Documentación en Google Drive `POSLyon/` (ERS, ERD, diagramas UML y File-Level Specs).
> **Directivas para agentes IA (OpenCode / Gemini):** Ver [`AGENTS.md`](./AGENTS.md).

---

## Arquitectura del Monorepo

```text
POSLyon-Monorepo/
├── AGENTS.md                 # Reglas ODD + Invariantes POSLyon + Protocolo Pomodoro (32k ctx)
├── docker-compose.yml        # PostgreSQL 16 Alpine en UTC estricto (Regla O-25)
├── docs/
│   └── ROADMAP_CORTES.md     # Hoja de ruta de Cortes Verticales (Corte 0 → Corte 5)
├── libs/
│   └── domain-core/          # @poslyon/domain-core — Dominio puro (Ce = 0)
└── apps/
    ├── backend-cloud/        # @poslyon/backend-cloud — NestJS + TypeORM + PostgreSQL
    └── pos-desktop/          # @poslyon/pos-desktop — Electron + React + Zustand + SQLite
```

---

## Arranque Rápido (Fedora Linux / Linux / macOS / Windows)

### 1. Requisitos previos
- **Node.js** `>= 20` (recomendado `22 LTS`)
- **pnpm** `>= 9`
- **Docker** + `docker compose` (o Podman con compose para PostgreSQL)

### 2. Clonar e instalar dependencias
```bash
git clone https://github.com/ContraIXosh/POSLyon-Monorepo.git
cd POSLyon-Monorepo
cp .env.example .env
pnpm install
```

### 3. Verificar Corte 0 (Build, Tipos y Tests)
```bash
pnpm typecheck
pnpm build
pnpm test
```

### 4. Levantar PostgreSQL (UTC estricto)
```bash
pnpm db:up
```

### 5. Levantar apps en desarrollo
```bash
# Backend Cloud (http://localhost:3000/api/health)
pnpm dev:backend

# Frontend POS Desktop (Vite dev server)
pnpm dev:desktop
```

> **Nota sobre SQLite nativo en Electron (Fedora 45):** Los tests unitarios de `apps/pos-desktop` corren `better-sqlite3` directamente sobre Node.js. Cuando lances la ventana nativa de Electron por primera vez en tu máquina, si el ABI de Electron difiere del de tu Node del sistema, ejecutá `pnpm --filter @poslyon/pos-desktop rebuild:native`.

---

## Flujo de Trabajo con OpenCode + Ollama (Sesiones Pomodoro)

1. Creá una rama para tu corte/tarea: `git checkout -b feat/corte-1-estados-carrito`
2. Iniciá `opencode` en la raíz del repositorio (lee `AGENTS.md` automáticamente).
3. Pegá la tarea acotada con su **Outcome** y **Criterios de Aceptación**.
4. Revisá los cambios (`git status`, `git diff`) y verificá la **DoD**:
   ```bash
   pnpm typecheck && pnpm build && pnpm test
   ```
5. Commiteá tu avance al cerrar el Pomodoro (`git commit -m "feat(corte-1): ..."`).
