import { crearFormateadorMoneda} from "../utils/numeros.js";

// PASO 1 · Configuración y validaciones
export const CONFIG = Object.freeze({ iva: 0.21, descuentoMaximo: 0.9, locale: "es-ES", moneda: "EUR" });
export const formatearMoneda = crearFormateadorMoneda(CONFIG.locale, CONFIG.moneda);
export const PATRON_SKU = /^[A-Z]{3}-\d{4}$/;
export class ErrorValidacion extends Error {
    constructor(campo, mensaje) {
        super(mensaje);
        this.name = "ErrorValidacion";
        this.campo = campo;
    }
}
// Si no es string o tiene pocos caracteres tras trim(), lanzar ErrorValidacion(campo, mensaje).
export function exigirTexto(campo, valor, longitudMinima = 2) {
    if (typeof valor !== 'string' || valor.trim().length < longitudMinima) {
        throw new ErrorValidacion(campo, `${campo} necesita ${longitudMinima}` );
    }
}

//  typeof number, Number.isFinite(valor) y valor >= 0.
export function exigirNumeroNoNegativo(campo, valor) {
    if (typeof valor !== 'number'|| !Number.isFinite(valor) || valor < 0 ) {
        throw new ErrorValidacion(campo, `${campo} el valor deber ser un número >= 0`);
    }
}


// Number.isInteger(valor) y valor > 0.
export function exigirEnteroPositivo(campo, valor) {
    if (!Number.isInteger(valor) || valor <= 0){
        throw new ErrorValidacion(campo, `${campo} debe ser entero > 0`);
    }
}

// Number.isInteger(valor) y valor >= 0.
export function exigirEnteroNoNegativo(campo, valor) {
    if(!Number.isInteger(valor) || valor < 0) {
        throw new ErrorValidacion(campo, `${campo} debe ser entero >= 0`);
    }
}

// ============================================================================
// Validaciones de formularios (PURAS: reciben el valor, devuelven el mensaje
// de error o `null` si es correcto). NO tocan el DOM: aplicarlas con
// setCustomValidity/reportValidity es trabajo de la vista.
// ============================================================================
export const PATRON_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarNombre(valor) {
    return String(valor).trim().length < 3
        ? "El nombre debe tener al menos 3 caracteres."
        : null;
}

export function validarCorreo(valor) {
    const texto = String(valor).trim();
    if (texto === "") {
        return "Introduce un correo electrónico.";
    }
    if (!PATRON_CORREO.test(texto)) {
        return "Introduce un correo electrónico válido.";
    }
    return null;
}

export function validarMensaje(valor) {
    return String(valor).trim().length < 10
        ? "El mensaje debe tener al menos 10 caracteres."
        : null;
}