/**
 * Identidades canónicas de sistema (Regla S-03 / RFC 4122).
 *
 * - UUID_ARTICULO_COMODIN (Nil UUID): representa un artículo vendido en modo
 *   Venta Rápida sin alta previa en catálogo (RF-12), manteniendo integridad
 *   referencial NOT NULL en VENTA_DETALLE.id_producto para posterior reconciliación (RF-13).
 * - UUID_SYSTEM_BOT: actor inmutable para eventos de auditoría generados por
 *   procesos automáticos del sistema (ej. alertas post-sincronización RF-07).
 */
export declare const UUID_ARTICULO_COMODIN: "00000000-0000-0000-0000-000000000000";
export declare const UUID_SYSTEM_BOT: "00000000-0000-0000-0000-000000000001";
export declare function isCanonicalSystemUuid(value: string): boolean;
//# sourceMappingURL=system-uuids.constants.d.ts.map