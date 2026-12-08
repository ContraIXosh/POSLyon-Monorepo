import { describe, expect, it } from 'vitest';
import {
  EstadoFinanciero,
  EstadoGeneral,
  EstadoLogistico,
  UUID_ARTICULO_COMODIN,
  actualizarCantidadItem,
  agregarItemAlCarrito,
  crearCarritoVacio,
} from '../index';

const PROD_COCA_ID = '11111111-1111-4111-8111-111111111111';
const PROD_PAN_ID = '22222222-2222-4222-8222-222222222222';

describe('Estados ortogonales de Venta', () => {
  it('expone string enums explícitos alineados al modelo canónico POSLyon', () => {
    expect(Object.values(EstadoGeneral)).toEqual([
      'BORRADOR',
      'CONFIRMADA',
      'CANCELADA',
      'DESCARTADO',
    ]);
    expect(Object.values(EstadoLogistico)).toEqual([
      'A_PREPARAR',
      'PREPARANDO',
      'CONTROLANDO',
      'INCOMPLETO',
      'LISTO_PARA_COBRAR',
      'ENTREGADO',
    ]);
    expect(Object.values(EstadoFinanciero)).toEqual([
      'PENDIENTE',
      'PAGADO',
      'FIADO',
      'PARCIAL',
    ]);
  });
});

describe('carrito.domain (Pure Core + Price Snapshotting)', () => {
  it('crea un carrito vacío en estado ortogonal inicial (BORRADOR / A_PREPARAR / PENDIENTE)', () => {
    const carrito = crearCarritoVacio();

    expect(carrito.items).toEqual([]);
    expect(carrito.total).toBe(0);
    expect(carrito.estadoGeneral).toBe(EstadoGeneral.BORRADOR);
    expect(carrito.estadoLogistico).toBe(EstadoLogistico.A_PREPARAR);
    expect(carrito.estadoFinanciero).toBe(EstadoFinanciero.PENDIENTE);
  });

  it('agrega ítems distintos y evita errores clásicos de punto flotante (0.1 + 0.2 = 0.3)', () => {
    const c0 = crearCarritoVacio();
    const c1 = agregarItemAlCarrito(c0, {
      productoId: PROD_COCA_ID,
      nombre: 'Caramelo A',
      precioUnitario: 0.1,
    });
    const c2 = agregarItemAlCarrito(c1, {
      productoId: PROD_PAN_ID,
      nombre: 'Caramelo B',
      precioUnitario: 0.2,
    });

    expect(c2.items).toHaveLength(2);
    expect(c2.total).toBe(0.3);
    // Verifica inmutabilidad del carrito previo
    expect(c0.items).toHaveLength(0);
    expect(c1.items).toHaveLength(1);
  });

  it('aplica Price Snapshotting: mantiene el precio congelado aunque cambie el catálogo', () => {
    const c1 = agregarItemAlCarrito(crearCarritoVacio(), {
      productoId: PROD_COCA_ID,
      nombre: 'Coca Cola 250ml',
      precioUnitario: 1000,
      cantidad: 1,
    });

    // El administrador sube el precio en catálogo a $1500 mientras el carrito sigue abierto
    const c2 = agregarItemAlCarrito(c1, {
      productoId: PROD_COCA_ID,
      nombre: 'Coca Cola 250ml',
      precioUnitario: 1500,
      cantidad: 2,
    });

    expect(c2.items).toHaveLength(1);
    expect(c2.items[0]).toEqual({
      productoId: PROD_COCA_ID,
      nombreSnapshot: 'Coca Cola 250ml',
      precioUnitarioSnapshot: 1000,
      cantidad: 3,
      subtotal: 3000,
    });
    expect(c2.total).toBe(3000);
  });

  it('permite agregar artículo comodín RFC 4122 para venta rápida (RF-12)', () => {
    const carrito = agregarItemAlCarrito(crearCarritoVacio(), {
      productoId: UUID_ARTICULO_COMODIN,
      nombre: 'Alfajor nuevo sin alta',
      precioUnitario: 850.5,
      cantidad: 2,
    });

    expect(carrito.items[0]?.productoId).toBe(UUID_ARTICULO_COMODIN);
    expect(carrito.total).toBe(1701);
  });

  it('actualiza cantidad preservando el precio snapshot y elimina el ítem al pasar a 0', () => {
    const c1 = agregarItemAlCarrito(crearCarritoVacio(), {
      productoId: PROD_COCA_ID,
      nombre: 'Coca Cola 250ml',
      precioUnitario: 1200,
      cantidad: 2,
    });
    const c2 = agregarItemAlCarrito(c1, {
      productoId: PROD_PAN_ID,
      nombre: 'Pan lactal',
      precioUnitario: 2500,
      cantidad: 1,
    });

    const c3 = actualizarCantidadItem(c2, PROD_COCA_ID, 5);
    expect(c3.items[0]?.subtotal).toBe(6000);
    expect(c3.total).toBe(8500);

    const c4 = actualizarCantidadItem(c3, PROD_COCA_ID, 0);
    expect(c4.items).toHaveLength(1);
    expect(c4.items[0]?.productoId).toBe(PROD_PAN_ID);
    expect(c4.total).toBe(2500);

    // Producto inexistente no modifica el carrito
    const c5 = actualizarCantidadItem(c4, '99999999-9999-4999-8999-999999999999', 3);
    expect(c5).toBe(c4);
  });

  it('rechaza entradas inválidas y modificaciones fuera de estado BORRADOR', () => {
    const vacio = crearCarritoVacio();

    expect(() =>
      agregarItemAlCarrito(vacio, {
        productoId: PROD_COCA_ID,
        nombre: 'Coca',
        precioUnitario: 100,
        cantidad: 0,
      }),
    ).toThrow();

    expect(() =>
      agregarItemAlCarrito(vacio, {
        productoId: PROD_COCA_ID,
        nombre: 'Coca',
        precioUnitario: -10,
      }),
    ).toThrow();

    expect(() => actualizarCantidadItem(vacio, PROD_COCA_ID, -1)).toThrow();

    const confirmado = {
      ...vacio,
      estadoGeneral: EstadoGeneral.CONFIRMADA,
    };

    expect(() =>
      agregarItemAlCarrito(confirmado, {
        productoId: PROD_COCA_ID,
        nombre: 'Coca',
        precioUnitario: 100,
      }),
    ).toThrow();

    expect(() => actualizarCantidadItem(confirmado, PROD_COCA_ID, 2)).toThrow();
  });
});
