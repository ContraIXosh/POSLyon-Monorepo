# AGENTS.md — POSLyon Monorepo (ODD + Cortes Verticales)

> **Instrucciones operativas para agentes y subagentes locales (OpenCode / Ollama `qwen3.5:9b`, 32k ctx).**
> Leé este archivo al inicio de cada sesión. Mantené el foco en el **Outcome** del corte actual.

---

## 1. Metodología: ODD + Cortes Verticales

- **ODD (Outcome-Driven Development):** Cada tarea se define por un **resultado observable y verificable (Outcome)** y criterios de aceptación explícitos, demostrables mediante tests automatizados.
- **Cortes Verticales (Vertical Slices):** Construimos funcionalidad real en rebanadas pequeñas, autocontenidas y probables en sesiones **Pomodoro (~25 min)**, en lugar de capas gigantes sin verificar.
- **Fuente de Verdad de Negocio:** La documentación en Google Drive `POSLyon/` (`ERS POSLyon`, `Diagrama de Entidad-Relación (ERD)`, diagramas UML y `file-level specs/`). No inventes ni contradigas reglas de negocio allí especificadas.

---

## 2. Mapa del Monorepo (`pnpm`)

```text
libs/domain-core      → @poslyon/domain-core   (Dominio puro: constantes, enums, contratos, reglas puras)
apps/backend-cloud    → @poslyon/backend-cloud (NestJS + TypeORM + PostgreSQL UTC)
apps/pos-desktop      → @poslyon/pos-desktop   (Electron + React + Zustand + SQLite WAL)
```

### Regla de Dependencias (Inviolable)
- `apps/backend-cloud` y `apps/pos-desktop` consumen `@poslyon/domain-core`.
- **`libs/domain-core` tiene acoplamiento eferente $C_e = 0$:** PROHIBIDO importar NestJS, TypeORM, React, Electron, Vite o SQLite dentro de `libs/domain-core`.
- Prohibido importar código entre `apps/backend-cloud` y `apps/pos-desktop` directamente.

---

## 3. Invariantes de Dominio POSLyon (No Negociables)

1. **UUIDv4 siempre:** Todas las claves primarias son UUID (nunca `INT`/`SERIAL` autoincrementales) para evitar colisiones offline-first.
   - Identidades canónicas RFC 4122 (regla S-03):
     - `UUID_ARTICULO_COMODIN = '00000000-0000-0000-0000-000000000000'` (RF-12 Venta Rápida).
     - `UUID_SYSTEM_BOT = '00000000-0000-0000-0000-000000000001'` (Auditoría automática).
2. **UTC estricto (O-25):** Fechas y cursores en ISO-8601 UTC con milisegundos. PostgreSQL corre con `-c timezone=UTC`.
3. **Soft Delete:** Prohibido `DELETE` físico en tablas de negocio; usar `deleted_at` (o `activo = false`).
4. **Concurrencia Optimista (OCC):** Toda entidad mutable concurrentemente incluye columna entera `version`.
5. **Stock Permisivo (C-12):** La caja nunca bloquea una venta por desfasaje de stock; se permite `stock_fisico < 0` con marca/alerta.
6. **Price Snapshotting:** Al agregar un producto al carrito o confirmar una venta se congela `precio_unitario` en el detalle; cambios de catálogo nunca alteran carritos abiertos.
7. **Transaccionalidad ACID:** Mutaciones financieras y de inventario siempre dentro de transacciones atómicas (`BEGIN ... COMMIT`).
8. **String Enums explícitos:** Siempre `enum Estado { BORRADOR = 'BORRADOR' }`, nunca enums numéricos implícitos.
9. **Estados Ortogonales de Venta:** Nunca mezclar estado general, logístico y financiero en un solo enum (`EstadoGeneral`, `EstadoLogistico`, `EstadoFinanciero`).

---

## 4. Protocolo para Subagentes Locales (Contexto 32k / Pomodoro)

Seguí estos 5 pasos en orden estricto:

1. **Contexto Mínimo:** Leé únicamente `AGENTS.md` y los archivos explícitamente indicados en la tarea. No recorras ni vuelques todo el repositorio.
2. **Plan Corto:** Antes de escribir código, redactá un plan de **máximo 5 puntos** alineado al *Outcome* pedido.
3. **Cambios Quirúrgicos:** Modificá solo los archivos dentro del alcance de la tarea. No refactorices código ajeno ni instales paquetes nuevos salvo que la tarea lo pida.
4. **Tests Verificables:** Cada criterio de aceptación del *Outcome* debe tener cobertura en Vitest (`*.spec.ts`). Prohibido usar `.skip`, `.only` o debilitar tests existentes.
5. **Definition of Done (DoD) Obligatoria:** Antes de declarar terminada la tarea, corré y verificá salida en verde (exit code `0`):
   ```bash
   pnpm typecheck
   pnpm build
   pnpm test
   ```

---

## 5. Estándar de Código

- TypeScript estricto (`strict: true`). Prohibido usar `any` (usá tipos explícitos o `unknown`) y prohibido `@ts-ignore` / `@ts-expect-error` para tapar fallos.
- Funciones puras y deterministas en `libs/domain-core` (sin `Date.now()` ni `Math.random()` ocultos sin inyección cuando afecten tests).
- Nombres de dominio en español consistente con el ERD de POSLyon (`Venta`, `ProductoSucursal`, `TurnoCaja`, `EstadoGeneral`, etc.) y código técnico limpio.
- Commits atómicos con Conventional Commits: `feat(corte-1): ...`, `test(domain): ...`, `fix(pos-desktop): ...`.

---

## 6. Comandos del Monorepo

| Comando | Qué hace |
| :--- | :--- |
| `pnpm install` | Instala dependencias de todos los workspaces |
| `pnpm typecheck` | Verifica tipos TypeScript en todo el monorepo |
| `pnpm build` | Compila `domain-core`, `backend-cloud` y `pos-desktop` en orden |
| `pnpm test` | Ejecuta todas las suites Vitest del monorepo |
| `pnpm db:up` | Levanta PostgreSQL 16 (UTC) con Docker Compose |
| `pnpm db:down` | Detiene PostgreSQL |
| `pnpm dev:backend` | Levanta `backend-cloud` en modo watch |
| `pnpm dev:desktop` | Levanta `pos-desktop` (Vite renderer) en modo desarrollo |
