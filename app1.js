import promptSync from "prompt-sync";
import { crearEstudiante } from "./modules/crear_estudiante.js";

const prompt = promptSync();

const nombre = prompt("Ingrese el nombre del estudiante: ");
const notasInput = prompt("Ingrese las notas separadas por coma: ");
const notas = notasInput.split(",").map(n => n.trim());

const estudiante = crearEstudiante(nombre, ...notas);

if (estudiante) {
console.log("Estudiante registrado:", estudiante);
}
