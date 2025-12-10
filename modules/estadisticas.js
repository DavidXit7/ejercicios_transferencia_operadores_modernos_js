export function estadisticas(jugadores) {
try {
    if (!Array.isArray(jugadores) || jugadores.length === 0) {
    throw new Error("La lista de jugadores no es válida.");
    }

    for (const j of jugadores) {
    if (!j.nombre || !j.stats || isNaN(j.stats.puntos)) {
        throw new Error(`Jugador inválido: ${JSON.stringify(j)}`);
    }
    }

    const [{ stats: { puntos: puntosPrimerJugador } }] = jugadores;

    const puntosTotales = jugadores.reduce((acc, j) => acc + j.stats.puntos, 0);

    return {
    puntosPrimerJugador,
    puntosTotales,
        jugadoresProcesados: [...jugadores]
    };
} catch (error) {
    console.error("Error al generar estadísticas:", error.message);
}
}
