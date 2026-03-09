let zoom = parseFloat(localStorage.getItem("zoomPagina")) || 1;

function aplicarZoom() {
    document.body.style.transform = "scale(" + zoom + ")";
    document.body.style.transformOrigin = "0 0";
}

document.addEventListener("DOMContentLoaded", function () {
    aplicarZoom();
});

function guardarZoom(valor) {
    zoom = valor;
    localStorage.setItem("zoomPagina", zoom);
    aplicarZoom();
}

function zoomMas() {
    guardarZoom(Math.min(zoom + 0.1, 2));
}

function zoomMenos() {
    guardarZoom(Math.max(zoom - 0.1, 0.5));
}