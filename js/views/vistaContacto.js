import { validarNombre, validarCorreo, validarMensaje } from "../utils/validations.js";

function aplicarValidacion(campo, mensajeError) {
    campo.setCustomValidity(mensajeError ?? "");
    return campo.reportValidity();
}

export function validarFormulario() {
    if (!aplicarValidacion(nombre, validarNombre(nombre.value))) {
        return;
    }

    if (!aplicarValidacion(correo, validarCorreo(correo.value))) {
        return;
    }

    if (!aplicarValidacion(mensaje, validarMensaje(mensaje.value))) {
        return;
    }

    const formulario = document.querySelector("form");
    formulario.reset();
}

const botonEnviar = document.getElementById("boton-enviar");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const mensaje = document.getElementById("mensaje");

if (botonEnviar) {
    botonEnviar.addEventListener("click", validarFormulario);
}

nombre.addEventListener("input", function() {
    nombre.setCustomValidity("");
});

correo.addEventListener("input", function() {
    correo.setCustomValidity("");
});

mensaje.addEventListener("input", function() {
    mensaje.setCustomValidity("");
});
