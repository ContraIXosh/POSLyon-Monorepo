/**
 * Dimensión logística y de preparación física (Región Ortogonal Logística).
 *
 * El estado INCOMPLETO activa la guarda C-11, bloqueando estrictamente el cobro
 * hasta rectificar el carrito en mostrador.
 */
export enum EstadoLogistico {
  A_PREPARAR = 'A_PREPARAR',
  PREPARANDO = 'PREPARANDO',
  CONTROLANDO = 'CONTROLANDO',
  INCOMPLETO = 'INCOMPLETO',
  LISTO_PARA_COBRAR = 'LISTO_PARA_COBRAR',
  ENTREGADO = 'ENTREGADO',
}
