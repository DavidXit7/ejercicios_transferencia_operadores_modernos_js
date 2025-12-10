// funciones/procesarCompra.js

export function procesar_compra(cliente, productos) {
try {
    if (!cliente.nombre || !cliente.correo) {
    throw new Error("El cliente debe tener nombre y correo.");
    }

    if (!Array.isArray(productos) || productos.length === 0) {
    throw new Error("La lista de productos debe ser un arreglo no vacío.");
    }

    for (const p of productos) {
    if (!p.nombre || isNaN(p.precio)) {
        throw new Error(`Producto inválido: ${JSON.stringify(p)}`);
    }
    }

    const clienteFinal = { ...cliente };

    const [primerProducto, ...restoProductos] = productos;

    const precioTotal = productos.reduce((acc, p) => acc + p.precio, 0);

    return {
    cliente: clienteFinal,
    totalProductos: productos.length,
    precioTotal,
    primerProducto
    };
} catch (error) {
    console.error("Error al procesar la compra:", error.message);
}
}
