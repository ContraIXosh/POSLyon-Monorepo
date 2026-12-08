export {
  UUID_ARTICULO_COMODIN,
  UUID_SYSTEM_BOT,
  isCanonicalSystemUuid,
} from './constants/system-uuids.constants';

export { EstadoGeneral } from './enums/estado-general.enum';
export { EstadoLogistico } from './enums/estado-logistico.enum';
export { EstadoFinanciero } from './enums/estado-financiero.enum';

export {
  type IItemCarrito,
  type ICarrito,
  type AgregarItemCarritoInput,
  crearCarritoVacio,
  agregarItemAlCarrito,
  actualizarCantidadItem,
} from './carrito/carrito.domain';
