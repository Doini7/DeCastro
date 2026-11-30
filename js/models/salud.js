export const EDAD_MINIMA = 5;
export const EDAD_MAXIMA = 100;

export const ALTURA_MINIMA_CM = 100;
export const ALTURA_MAXIMA_CM = 250;

export const PESO_MINIMO_KG = 20;
export const PESO_MAXIMO_KG = 300;

export const CATEGORIAS_IMC = [
    { max: 16, nombre: "Infrapeso (delgadez severa)" },
    { max: 17, nombre: "Infrapeso (delgadez moderada)" },
    { max: 18.5, nombre: "Infrapeso (delgadez aceptable)" },
    { max: 25, nombre: "Peso normal" },
    { max: 30, nombre: "Sobrepeso" },
    { max: 35, nombre: "Obeso (Tipo I)" },
    { max: 40.01, nombre: "Obeso (Tipo II)" },
    { max: Infinity, nombre: "Obeso (Tipo III)" }
];

export const CATEGORIAS_EDAD = [
    { max: 8, nombre: "Prebenjamín" },
    { max: 10, nombre: "Benjamín" },
    { max: 12, nombre: "Alevín" },
    { max: 14, nombre: "Infantil" },
    { max: 16, nombre: "Cadete" },
    { max: 18, nombre: "Juvenil" },
    { max: Infinity, nombre: "Sénior" }
];

export function calcularIMC(peso, altura) {
    if (isNaN(peso) || isNaN(altura)) {
        return { error: "Introduce un peso y una altura." };
    }

    if (altura < ALTURA_MINIMA_CM || altura > ALTURA_MAXIMA_CM) {
        return { error: "La altura debe estar entre " + ALTURA_MINIMA_CM + " y " + ALTURA_MAXIMA_CM + " cm." };
    }

    if (peso < PESO_MINIMO_KG || peso > PESO_MAXIMO_KG) {
        return { error: "El peso debe estar entre " + PESO_MINIMO_KG + " y " + PESO_MAXIMO_KG + " kg." };
    }

    const imc = peso / Math.pow(altura / 100, 2);
    const categoria = CATEGORIAS_IMC.find((c) => imc < c.max).nombre;

    return { imc, categoria };
}

export function calcularFCM(edad, sexo) {
    if (isNaN(edad) || edad < EDAD_MINIMA || edad > EDAD_MAXIMA) {
        return { error: "Introduce una edad entre " + EDAD_MINIMA + " y " + EDAD_MAXIMA + " años." };
    }

    if (sexo === "") {
        return { error: "Selecciona hombre o mujer." };
    }

    const fcm = sexo === "hombre" ? 220 - edad : 226 - edad;

    return { fcm };
}

export function categoriaPorEdad(edad) {
    if (isNaN(edad) || edad < EDAD_MINIMA || edad > EDAD_MAXIMA) {
        return { error: "Introduce una edad entre " + EDAD_MINIMA + " y " + EDAD_MAXIMA + " años." };
    }

    const categoria = CATEGORIAS_EDAD.find((c) => edad < c.max).nombre;

    return { categoria };
}
