import { calcularIMC, calcularFCM, categoriaPorEdad } from "../models/salud.js";

function mostrarResultado(contenedor, textos) {
    contenedor.textContent = "";

    for (let texto of textos) {
        const parrafo = document.createElement("p");
        parrafo.textContent = texto;
        contenedor.appendChild(parrafo);
    }
}

function alCalcularIMC() {
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const resultado = document.getElementById("resultado");

    const datos = calcularIMC(peso, altura);

    if (datos.error) {
        mostrarResultado(resultado, [datos.error]);
        return;
    }

    mostrarResultado(resultado, ["Tu IMC es " + datos.imc.toFixed(2), datos.categoria]);
}

function alCalcularFCM() {
    const edad = parseInt(document.getElementById("edad").value);
    const sexo = document.getElementById("sexo").value;
    const resultado = document.getElementById("resultado-fcm");

    const datos = calcularFCM(edad, sexo);

    if (datos.error) {
        mostrarResultado(resultado, [datos.error]);
        return;
    }

    mostrarResultado(resultado, ["Tu FCM máxima estimada es " + datos.fcm + " pulsaciones por minuto."]);
}

function alVerCategoria() {
    const edad = parseInt(document.getElementById("edad-categoria").value);
    const resultado = document.getElementById("resultado-categoria");

    const datos = categoriaPorEdad(edad);

    if (datos.error) {
        mostrarResultado(resultado, [datos.error]);
        return;
    }

    mostrarResultado(resultado, ["Tu categoría es: " + datos.categoria]);
}

function registrarFormulario(id, funcion) {
    const formulario = document.getElementById(id);

    if (!formulario) {
        return;
    }

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        funcion();
    });
}

registrarFormulario("formulario-imc", alCalcularIMC);
registrarFormulario("formulario-fcm", alCalcularFCM);
registrarFormulario("formulario-categorias", alVerCategoria);
