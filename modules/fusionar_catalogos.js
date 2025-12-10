export function fusionar_catalogos(a, b) {
try {

    if (!Array.isArray(a) || !Array.isArray(b)) {
    throw new Error("Ambos parámetros deben ser arreglos.");
    }

    const catalogoFinal = [...a, ...b];

    const catalogoOrdenado = [...catalogoFinal].sort((x, y) => x.precio - y.precio);

    return catalogoOrdenado;
} catch (error) {
    console.error("Error al fusionar catálogos:", error.message);
}
}