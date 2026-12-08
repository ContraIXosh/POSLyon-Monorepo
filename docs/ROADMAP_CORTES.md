# Roadmap de Cortes Verticales — POSLyon Monorepo (ODD)

> Cada **Corte Vertical** entrega un **Outcome verificable** de negocio usando como fuente de verdad los documentos de Google Drive `POSLyon/`. Cada corte se subdivide en **Pomodoros (~25 min)** pensados para subagentes locales (`opencode` + `qwen3.5:9b`, 32k ctx).

---

## Corte 0 — Infraestructura Base Verificada ✅ (Completado)
**Outcome:** El monorepo pnpm compila, pasa typecheck y tests en los 3 workspaces (`domain-core`, `backend-cloud`, `pos-desktop`), con `AGENTS.md` ODD y PostgreSQL UTC en Docker listos.
- [x] Workspaces pnpm + TypeScript estricto + alias `@poslyon/domain-core`
- [x] Constantes canónicas `UUID_ARTICULO_COMODIN` y `UUID_SYSTEM_BOT` (S-03)
- [x] Bootstrap NestJS + TypeORM (UTC) + `GET /api/health`
- [x] Bootstrap Electron + React + Zustand + SQLite WAL (`:memory:` testeado)
- [x] `docker-compose.yml` PostgreSQL 16 UTC + `AGENTS.md` ODD

---

## Corte 1 — Primera Venta Local-First en Mostrador (MVP de Caja)
**Outcome:** Un cajero puede escanear productos, construir un carrito con *Price Snapshotting*, confirmar una venta en efectivo y persistirla localmente en SQLite (modo WAL) aunque no haya internet.
- [ ] **Pomodoro 1.1 (`domain-core`):** Enums ortogonales de Venta (`EstadoGeneral`, `EstadoLogistico`, `EstadoFinanciero`) + contratos puros (`IItemCarrito`, `ICarrito`) + servicio puro de cálculo de carrito con *Price Snapshotting* y tests Vitest.
- [ ] **Pomodoro 1.2 (`pos-desktop` SQLite):** Migración local de tablas `producto_global`, `producto_sucursal`, `venta`, `venta_detalle` y repositorio SQLite transaccional (`BEGIN/COMMIT`).
- [ ] **Pomodoro 1.3 (`pos-desktop` Zustand + UI):** `useCarritoStore` conectado a `@poslyon/domain-core` + pantalla mínima de mostrador (búsqueda/escaneo + lista + cobro efectivo).
- [ ] **Pomodoro 1.4 (`backend-cloud`):** Endpoint `POST /api/ventas` y `GET /api/productos` con TypeORM + PostgreSQL + tests de integración.

---

## Corte 2 — Turnos de Caja y Arqueo Ciego (RF-17 / O-23)
**Outcome:** Ninguna venta puede confirmarse sin turno abierto; al cerrar caja el cajero declara el efectivo a ciegas y el sistema calcula la diferencia real sin exponer el esperado previo.

---

## Corte 3 — Pagos Mixtos, Clientes y Cuenta Corriente (*Signed Ledger*, RF-05 / RF-07 / RF-08)
**Outcome:** Una venta admite pagos combinados (ej. Efectivo + Fiado) respetando saldo deudor, libro mayor inmutable append-only e impacto real en gaveta (O-21).

---

## Corte 4 — Sincronización Local-First (Push / Pull con Cursores UTC O-25)
**Outcome:** Las ventas realizadas offline en `pos-desktop` se sincronizan idempotentemente (O-22) hacia `backend-cloud` y descargan actualizaciones incrementales de catálogo/precios.

---

## Corte 5 — Promociones, Devoluciones/NC y Reconciliación de Comodines
**Outcome:** Motor Strategy de promociones (RF-06), devoluciones con deducción proporcional anti-arbitraje (RF-09/RF-10) y reconciliación de `UUID_ARTICULO_COMODIN` (RF-12/RF-13).
