
export function crear_estudiante(nombre, ...notas) {
try {
    for (const nota of notas) {
    if (isNaN(nota)) {
        throw new Error(`Nota inválida: ${nota}`);
    }
    }

    const [primeraNota, ...restoNotas] = notas.map(Number);

    const sumaResto = restoNotas.reduce((acc, n) => acc + n, 0);
    const promedioResto = restoNotas.length > 0 ? sumaResto / restoNotas.length : 0;

    return {
    nombre,
    primeraNota,
    promedioResto,
    totalNotas: notas.length
    };
} catch (error) {
    console.error("Error al crear estudiante:", error.message);
}
}
