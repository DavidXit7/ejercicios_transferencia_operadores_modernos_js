import promptSync from "prompt-sync";
import { crear_estudiante, fusionar_catalogos, procesar_compra, estadisticas, configuracion_final } from "./modules/barril.js";

const prompt = promptSync();

function menu() {
    console.log("\n=== MENÚ DE EJERCICIOS ===");
    console.log("1. Sistema de registro académico");
    console.log("2. Fusión de catálogos digitales");
    console.log("3. Procesamiento de compras");
    console.log("4. Informe de estadísticas deportivas");
    console.log("5. Motor de configuración avanzada");
    console.log("0. Salir");
}

let opcion = "";
while (opcion !== "0") {
    menu();
    opcion = prompt("Seleccione el número del ejercicio que desea ejecutar: ");

    switch (opcion) {
        case "1":
            const nombre = prompt("Ingrese el nombre del estudiante: ");
            const notasInput = prompt("Ingrese las notas separadas por coma: ");
            const notas = notasInput.split(",").map(n => n.trim());
            console.log(crear_estudiante(nombre, ...notas));
            break;

        case "2":
            const entradaA = prompt("Catálogo A (formato nombre-precio separados por coma): ");
            const entradaB = prompt("Catálogo B (formato nombre-precio separados por coma): ");
            const catalogoA = entradaA.split(",").map((item, i) => {
                const [nombre, precio] = item.split("-").map(e => e.trim());
                return { id: i + 1, nombre, precio: Number(precio) };
            });
            const catalogoB = entradaB.split(",").map((item, i) => {
                const [nombre, precio] = item.split("-").map(e => e.trim());
                return { id: catalogoA.length + i + 1, nombre, precio: Number(precio) };
            });
            console.log(fusionar_catalogos(catalogoA, catalogoB));
            break;

        case "3":
            const nombreCliente = prompt("Nombre del cliente: ");
            const correoCliente = prompt("Correo del cliente: ");
            const productosInput = prompt("Productos (formato nombre-precio separados por coma): ");
            const productos = productosInput.split(",").map(item => {
                const [nombre, precio] = item.split("-").map(e => e.trim());
                return { nombre, precio: Number(precio) };
            });
            console.log(procesar_compra({ nombre: nombreCliente, correo: correoCliente }, productos));
            break;

        case "4":
            const jugadoresInput = prompt("Jugadores (formato nombre-puntos-asistencias separados por coma): ");
            const jugadores = jugadoresInput.split(",").map(item => {
                const [nombre, puntos, asistencias] = item.split("-").map(e => e.trim());
                return { nombre, stats: { puntos: Number(puntos), asistencias: Number(asistencias) } };
            });
            console.log(estadisticas(jugadores));
            break;

        case "5":
            const cantidad = Number(prompt("¿Cuántas configuraciones desea ingresar?: "));
            const configuraciones = [];
            for (let i = 0; i < cantidad; i++) {
                const entrada = prompt(`Configuración ${i + 1} (formato clave=valor separados por coma): `);
                const pares = entrada.split(",").map(par => {
                    const [clave, valor] = par.split("=").map(e => e.trim());
                    const valorConvertido = isNaN(valor) ? valor : Number(valor);
                    return [clave, valorConvertido];
                });
                configuraciones.push(Object.fromEntries(pares));
            }
            console.log(configuracion_final(...configuraciones));
            break;

        case "0":
            console.log("Saliendo del programa...");
            break;

        default:
            console.log("Opción inválida. Intente nuevamente.");
    }
}

