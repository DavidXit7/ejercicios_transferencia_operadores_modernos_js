export function configuracion_final(...configs) {
try {

    for (const c of configs) {
    if (typeof c !== "object" || c === null || Array.isArray(c)) {
        throw new Error("Cada configuración debe ser un objeto válido.");
    }
    }

    const finalConfig = configs.reduce((acc, conf) => ({ ...acc, ...conf }), {});

    return { ...finalConfig, validacion: true };
} catch (error) {
    console.error("Error al procesar configuraciones:", error.message);
    return { validacion: false };
}
}

