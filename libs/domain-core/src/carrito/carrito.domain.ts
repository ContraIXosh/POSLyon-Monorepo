import { EstadoFinanciero } from '../enums/estado-financiero.enum';
import { EstadoGeneral } from '../enums/estado-general.enum';
import { EstadoLogistico } from '../enums/estado-logistico.enum';

export interface IItemCarrito {
  readonly productoId: string;
  readonly nombreSnapshot: string;
  readonly precioUnitarioSnapshot: number;
  readonly cantidad: number;
  readonly subtotal: number;
}

export interface ICarrito {
  readonly items: readonly IItemCarrito[];
  readonly estadoGeneral: EstadoGeneral;
  readonly estadoLogistico: EstadoLogistico;
  readonly estadoFinanciero: EstadoFinanciero;
  readonly total: number;
}

export interface AgregarItemCarritoInput {
  readonly productoId: string;
  readonly nombre: string;
  readonly precioUnitario: number;
  readonly cantidad?: number;
}

function redondearMoneda(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

function calcularTotal(items: readonly IItemCarrito[]): number {
  const suma = items.reduce((acumulado, item) => acumulado + item.subtotal, 0);
  return redondearMoneda(suma);
}

function assertCarritoEditable(carrito: ICarrito): void {
  if (carrito.estadoGeneral !== EstadoGeneral.BORRADOR) {
    throw new Error(
      `No se puede modificar un carrito en estado "${carrito.estadoGeneral}". Solo se permiten cambios en BORRADOR.`,
    );
  }
}

export function crearCarritoVacio(): ICarrito {
  return {
    items: [],
    estadoGeneral: EstadoGeneral.BORRADOR,
    estadoLogistico: EstadoLogistico.A_PREPARAR,
    estadoFinanciero: EstadoFinanciero.PENDIENTE,
    total: 0,
  };
}

/**
 * Agrega un producto al carrito aplicando Price Snapshotting:
 * - Si el producto no está en el carrito, congela `precioUnitario` en `precioUnitarioSnapshot`.
 * - Si el producto ya existe en el carrito, suma la cantidad manteniendo intacto el
 *   `precioUnitarioSnapshot` original para proteger al cliente frente a cambios de catálogo
 *   durante la compra.
 */
export function agregarItemAlCarrito(
  carrito: ICarrito,
  input: AgregarItemCarritoInput,
): ICarrito {
  assertCarritoEditable(carrito);

  const productoId = input.productoId.trim();
  const nombre = input.nombre.trim();
  const cantidad = input.cantidad ?? 1;

  if (productoId.length === 0) {
    throw new Error('El productoId es obligatorio para agregar un ítem al carrito.');
  }
  if (nombre.length === 0) {
    throw new Error('El nombre del producto es obligatorio.');
  }
  if (!Number.isFinite(cantidad) || cantidad <= 0) {
    throw new Error('La cantidad a agregar debe ser un número mayor a 0.');
  }
  if (!Number.isFinite(input.precioUnitario) || input.precioUnitario < 0) {
    throw new Error('El precio unitario no puede ser negativo.');
  }

  const indiceExistente = carrito.items.findIndex(
    (item) => item.productoId === productoId,
  );

  let nuevosItems: IItemCarrito[];

  if (indiceExistente >= 0) {
    nuevosItems = carrito.items.map((item, idx) => {
      if (idx !== indiceExistente) {
        return item;
      }
      const nuevaCantidad = redondearMoneda(item.cantidad + cantidad);
      return {
        ...item,
        cantidad: nuevaCantidad,
        subtotal: redondearMoneda(item.precioUnitarioSnapshot * nuevaCantidad),
      };
    });
  } else {
    const precioCongelado = redondearMoneda(input.precioUnitario);
    const cantidadNormalizada = redondearMoneda(cantidad);
    const nuevoItem: IItemCarrito = {
      productoId,
      nombreSnapshot: nombre,
      precioUnitarioSnapshot: precioCongelado,
      cantidad: cantidadNormalizada,
      subtotal: redondearMoneda(precioCongelado * cantidadNormalizada),
    };
    nuevosItems = [...carrito.items, nuevoItem];
  }

  return {
    ...carrito,
    items: nuevosItems,
    total: calcularTotal(nuevosItems),
  };
}

/**
 * Actualiza la cantidad de un ítem ya presente en el carrito preservando su
 * `precioUnitarioSnapshot`. Si `nuevaCantidad === 0`, elimina el ítem.
 */
export function actualizarCantidadItem(
  carrito: ICarrito,
  productoId: string,
  nuevaCantidad: number,
): ICarrito {
  assertCarritoEditable(carrito);

  if (!Number.isFinite(nuevaCantidad) || nuevaCantidad < 0) {
    throw new Error('La nueva cantidad debe ser mayor o igual a 0.');
  }

  const existe = carrito.items.some((item) => item.productoId === productoId);
  if (!existe) {
    return carrito;
  }

  const nuevosItems: IItemCarrito[] =
    nuevaCantidad === 0
      ? carrito.items.filter((item) => item.productoId !== productoId)
      : carrito.items.map((item) => {
          if (item.productoId !== productoId) {
            return item;
          }
          const cantidadNormalizada = redondearMoneda(nuevaCantidad);
          return {
            ...item,
            cantidad: cantidadNormalizada,
            subtotal: redondearMoneda(
              item.precioUnitarioSnapshot * cantidadNormalizada,
            ),
          };
        });

  return {
    ...carrito,
    items: nuevosItems,
    total: calcularTotal(nuevosItems),
  };
}
