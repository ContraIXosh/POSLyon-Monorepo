/**
 * Dimensión transaccional base de la entidad Venta (Región Ortogonal General).
 *
 * - BORRADOR: Carrito abierto o en edición en SQLite local (solo afecta stock_reservado).
 * - CONFIRMADA: Venta cerrada; fija id_turno_caja, descuenta stock_fisico y viaja a Cloud.
 * - CANCELADA: Anulación formal de una venta previamente CONFIRMADA.
 * - DESCARTADO: Borrador abandonado o expirado localmente (100% local, nunca viaja a Cloud).
 */
export enum EstadoGeneral {
  BORRADOR = 'BORRADOR',
  CONFIRMADA = 'CONFIRMADA',
  CANCELADA = 'CANCELADA',
  DESCARTADO = 'DESCARTADO',
}
