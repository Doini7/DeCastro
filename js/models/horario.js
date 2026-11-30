export function generarFranjasHorarias(horaInicio, horaFin, intervalo) {
    let franjas = [];

    for (let hora = horaInicio; hora < horaFin; hora += intervalo) {
        let horaFinal = hora + intervalo;
        franjas.push(hora + ":00-" + horaFinal + ":00");
    }

    return franjas;
}
