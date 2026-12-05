document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("modoInclusivo") === "true") {
        document.body.classList.add("modo-inclusivo");
    }

    const btnMusica = document.getElementById("btn-musica");
    if (btnMusica && localStorage.getItem("musicaActiva") === "true") {
        btnMusica.title = "Tocá para reanudar o pausar la música paraguaya";
    }
});

function toggleModoInclusivo() {
    document.body.classList.toggle("modo-inclusivo");
    const estaActivo = document.body.classList.contains("modo-inclusivo");
    localStorage.setItem("modoInclusivo", String(estaActivo));
}

function mostrarDatosCreador() {
    alert(
        "Creador: Richard Medina\n" +
        "Ubicación: Trujui, Buenos Aires\n" +
        "Proyecto: Mbejú Tradicional - Trabajo Práctico JS (Potrero Digital)"
    );
}

const audioParaguay = new Audio("musica-paraguay.mp3");
audioParaguay.loop = true;
audioParaguay.volume = 0.35;

function actualizarBotonMusica(reproduciendo) {
    const btn = document.getElementById("btn-musica");
    if (!btn) return;
    btn.classList.toggle("musica-activa", reproduciendo);
    btn.innerHTML = reproduciendo
        ? '<i class="fa-solid fa-volume-high"></i> Pausar Música'
        : '<i class="fa-solid fa-music"></i> Música Paraguaya';
}

function toggleMusica() {
    if (audioParaguay.paused) {
        audioParaguay.play().then(() => {
            localStorage.setItem("musicaActiva", "true");
            actualizarBotonMusica(true);
        }).catch(() => {
            alert("Tocá de nuevo para habilitar la reproducción de audio.");
        });
    } else {
        audioParaguay.pause();
        localStorage.setItem("musicaActiva", "false");
        actualizarBotonMusica(false);
    }
}
