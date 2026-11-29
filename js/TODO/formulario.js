function validarNombre() {
    const nombre = document.getElementById("nombre");

    if (nombre.value.trim().length < 3) {
        nombre.setCustomValidity("El nombre debe tener al menos 3 caracteres.");
    } else {
        nombre.setCustomValidity("");
    }

    return nombre.reportValidity();
}

function validarCorreo() {
    const correo = document.getElementById("correo");

    if (correo.value.trim() === "") {
        correo.setCustomValidity("Introduce un correo electrónico.");
    } else if (!correo.validity.valid) {
        correo.setCustomValidity("Introduce un correo electrónico válido.");
    } else {
        correo.setCustomValidity("");
    }

    return correo.reportValidity();
}

function validarMensaje() {
    const mensaje = document.getElementById("mensaje");

    if (mensaje.value.trim().length < 10) {
        mensaje.setCustomValidity("El mensaje debe tener al menos 10 caracteres.");
    } else {
        mensaje.setCustomValidity("");
    }

    return mensaje.reportValidity();
}

function validarFormulario() {
    if (!validarNombre()) {
        return;
    }

    if (!validarCorreo()) {
        return;
    }

    if (!validarMensaje()) {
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