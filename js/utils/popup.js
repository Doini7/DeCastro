export function abrirVentanaEmergente(url) {
    const caracteristicas = "width=420,height=400,toolbar=no,menubar=no,location=no," +"scrollbars=no,resizable=no";

    const ventana = window.open(url, "_blank", caracteristicas);

    if (ventana) {
        ventana.opener = null;
    }

    return ventana;
}

document.querySelectorAll("a[data-popup]").forEach(function (enlace) {
    enlace.addEventListener("click", function (evento) {
        evento.preventDefault();

        if (!abrirVentanaEmergente(enlace.getAttribute("data-popup"))) {
            window.alert("El navegador ha bloqueado la ventana emergente del aviso legal. " +
                "Permite los pop-ups de este sitio para verla.");
        }
    });
});