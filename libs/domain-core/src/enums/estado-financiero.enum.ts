/**
 * Dimensión contable histórica del cobro de una venta (Región Ortogonal Financiera).
 *
 * - PENDIENTE: Sin cobros registrados aún (no genera movimiento en caja).
 * - PAGADO: 100% cobrado al instante.
 * - FIADO: 100% cargado al libro mayor de cuenta corriente del cliente.
 * - PARCIAL: Pago mixto (parte inmediata + saldo residual en cuenta corriente).
 */
export enum EstadoFinanciero {
  PENDIENTE = 'PENDIENTE',
  PAGADO = 'PAGADO',
  FIADO = 'FIADO',
  PARCIAL = 'PARCIAL',
}
