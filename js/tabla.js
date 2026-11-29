function generarFranjasHorarias(horaInicio, horaFin, intervalo) {

    let franjas = [];

    for (let hora = horaInicio; hora < horaFin; hora += intervalo) {
        let horaFinal = hora + intervalo;
        franjas.push(hora + ":00-" + horaFinal + ":00");
    }
    return franjas;
}

function generarTablaHoraria(id, cabeceras, franjas) {
    const contenedor = document.getElementById(id);

    const tabla = document.createElement("table");
    tabla.classList.add("tabla-horaria");

    const thead = document.createElement("thead");
    const filaCabecera = document.createElement("tr");

    for (let cabecera of cabeceras) {
        const th = document.createElement("th");
        th.textContent = cabecera;
        filaCabecera.appendChild(th);
    }

    thead.appendChild(filaCabecera);
    tabla.appendChild(thead);

    const tbody = document.createElement("tbody");

    for (let franja of franjas) {
        const fila = document.createElement("tr");

        const tdHora = document.createElement("td");
        tdHora.textContent = franja;
        fila.appendChild(tdHora);

        for (let i = 1; i < cabeceras.length; i++) {
            const td = document.createElement("td");
            td.textContent = "Abierto";
            fila.appendChild(td);
        }

        tbody.appendChild(fila);
    }

    tabla.appendChild(tbody);
    contenedor.appendChild(tabla);
}

function cerrarHora(id, dia, intervalo) {

    if (dia < 1) {
        return;
    }

    const tabla = document.getElementById(id);
    const filas = tabla.querySelectorAll("tbody tr");

    for (let fila of filas) {

        const hora = fila.children[0].textContent;

        if (hora === intervalo) {
            fila.children[dia].textContent = "Cerrado";
        }
    }
}

function tablas() {
    const franjasManyana = generarFranjasHorarias(8, 15, 2);
    const franjasTarde = generarFranjasHorarias(16, 21, 1);

    generarTablaHoraria(
        "tabla-manyana",
        ["Hora", "Lun", "Mar", "Mié", "Jue", "Vie"],
        franjasManyana,
    );

    generarTablaHoraria(
        "tabla-tarde",
        ["Hora", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
        franjasTarde,
    );

    cerrarHora(
        "tabla-tarde",
        1,
        "17:00-18:00"
    );
}

tablas();