export const MESES = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

export function mostrarFecha() {
    const dia = document.getElementById("dia");
    const mes = document.getElementById("mes");
    const anyo = document.getElementById("anyo");

    if (!dia || !mes || !anyo) {
        return;
    }

    const fecha = new Date();

    dia.textContent = String(fecha.getDate()).padStart(2, "0");
    mes.textContent = MESES[fecha.getMonth()];
    anyo.textContent = fecha.getFullYear();
}

mostrarFecha();