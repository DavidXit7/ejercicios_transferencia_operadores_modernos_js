import { estadisticas } from "./modules/estadisticas.js";
import promptSync from "prompt-sync";

const prompt = promptSync();

console.log("Ingrese jugadores en formato nombre-puntos-asistencias separados por coma:");
const entrada = prompt("Jugadores: ");

const jugadores = entrada.split(",").map(item => {
const [nombre, puntos, asistencias] = item.split("-").map(e => e.trim());
return { nombre, stats: { puntos: Number(puntos), asistencias: Number(asistencias) } };
});

const informe = estadisticas(jugadores);

if (informe) {
console.log("Informe de estadísticas:");
console.log("Puntos del primer jugador:", informe.puntosPrimerJugador);
console.log("Puntos totales del equipo:", informe.puntosTotales);
console.log("Lista de jugadores procesados:", informe.jugadoresProcesados);
}
