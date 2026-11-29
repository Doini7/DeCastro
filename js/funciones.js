const EDAD_MINIMA = 5;
const EDAD_MAXIMA = 100;

const ALTURA_MINIMA_CM = 100;
const ALTURA_MAXIMA_CM = 250;

const PESO_MINIMO_KG = 20;
const PESO_MAXIMO_KG = 300;

const CATEGORIAS_IMC = [
    { max: 16, nombre: "Infrapeso (delgadez severa)" },
    { max: 17, nombre: "Infrapeso (delgadez moderada)" },
    { max: 18.5, nombre: "Infrapeso (delgadez aceptable)" },
    { max: 25, nombre: "Peso normal" },
    { max: 30, nombre: "Sobrepeso" },
    { max: 35, nombre: "Obeso (Tipo I)" },
    { max: 40.01, nombre: "Obeso (Tipo II)" },
    { max: Infinity, nombre: "Obeso (Tipo III)" }
];

const CATEGORIAS_EDAD = [
    { max: 8, nombre: "Prebenjamín" },
    { max: 10, nombre: "Benjamín" },
    { max: 12, nombre: "Alevín" },
    { max: 14, nombre: "Infantil" },
    { max: 16, nombre: "Cadete" },
    { max: 18, nombre: "Juvenil" },
    { max: Infinity, nombre: "Sénior" }
];


function mostrarResultado(contenedor, textos) {

    contenedor.textContent = "";

    for (let texto of textos) {
        const parrafo = document.createElement("p");
        parrafo.textContent = texto;
        contenedor.appendChild(parrafo);
    }
}

function calcularIMC() {

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const resultado = document.getElementById("resultado");


    if (isNaN(peso) || isNaN(altura)) {
        mostrarResultado(resultado, ["Introduce un peso y una altura."]);
        return;
    }

    if (altura < ALTURA_MINIMA_CM || altura > ALTURA_MAXIMA_CM) {

        mostrarResultado(resultado, ["La altura debe estar entre " + ALTURA_MINIMA_CM + " y " + ALTURA_MAXIMA_CM + " cm."]);
        return;
    }

    if (peso < PESO_MINIMO_KG || peso > PESO_MAXIMO_KG) {
        mostrarResultado(resultado, [ "El peso debe estar entre " + PESO_MINIMO_KG + " y " +PESO_MAXIMO_KG + " kg."]);
        return;
    }


    const imc = peso / Math.pow(altura / 100, 2);

    let categoria;

    for (let categoriaIMC of CATEGORIAS_IMC) {
        if (imc < categoriaIMC.max) {
            categoria = categoriaIMC.nombre;
            break;
        }
    }
    mostrarResultado(resultado, ["Tu IMC es " + imc.toFixed(2), categoria]);
}

function calcularFCM() {
    const edad = parseInt(document.getElementById("edad").value);
    const sexo = document.getElementById("sexo").value;
    const resultado = document.getElementById("resultado-fcm");

    if (isNaN(edad) || edad < EDAD_MINIMA || edad > EDAD_MAXIMA) {
        mostrarResultado(resultado, ["Introduce una edad entre " + EDAD_MINIMA + " y " + EDAD_MAXIMA + " años."]);
        return;
    }

    if (sexo === "") {
        mostrarResultado(resultado, ["Selecciona hombre o mujer."]);
        return;
    }

    let fcm;

    if (sexo === "hombre") {
        fcm = 220 - edad;
    } else {
        fcm = 226 - edad;
    }

    mostrarResultado(resultado, ["Tu FCM máxima estimada es " + fcm + " pulsaciones por minuto."]);
}

function categoriasPorEdad() {
    const edad = parseInt(document.getElementById("edad-categoria").value);
    const resultado = document.getElementById("resultado-categoria");

    if (isNaN(edad) || edad < EDAD_MINIMA || edad > EDAD_MAXIMA) {
        mostrarResultado(resultado, ["Introduce una edad entre " + EDAD_MINIMA + " y " + EDAD_MAXIMA + " años."]);
        return;
    }

    let categoria;

    for (let categoriaEdad of CATEGORIAS_EDAD) {
        if (edad < categoriaEdad.max) {
            categoria = categoriaEdad.nombre;
            break;
        }
    }
    mostrarResultado(resultado, ["Tu categoría es: " + categoria]);
}

function registrarFormulario(id, funcion) {
    const formulario = document.getElementById(id);

    if (!formulario) {
        return;
    }

    formulario.addEventListener(
        "submit",
        function(evento) {
            evento.preventDefault();
            funcion();
        }
    );
}


registrarFormulario(
    "formulario-imc",
    calcularIMC
);

registrarFormulario(
    "formulario-fcm",
    calcularFCM
);

registrarFormulario(
    "formulario-categorias",
    categoriasPorEdad
);