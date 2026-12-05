const audioParaguay = new Audio("musica-paraguaya-2.mp3");
audioParaguay.loop = true;
audioParaguay.volume = 0.35;

function actualizarBotonMusica(reproduciendo) {
    const btn = document.getElementById("btn-musica");
    if (!btn) return;

    btn.classList.toggle("musica-activa", reproduciendo);
    btn.classList.toggle("btn-warning", reproduciendo);
    btn.classList.toggle("btn-outline-warning", !reproduciendo);

    btn.innerHTML = reproduciendo
        ? '<i class="fa-solid fa-volume-high" aria-hidden="true"></i> Pausar Música'
        : '<i class="fa-solid fa-music" aria-hidden="true"></i> Música Paraguaya';
}

function actualizarBotonModoInclusivo(activo) {
    const btnAccesibilidad = document.getElementById("btn-accesibilidad");
    if (!btnAccesibilidad) return;

    btnAccesibilidad.innerHTML = activo
        ? '<i class="fa-solid fa-eye-slash" aria-hidden="true"></i> Modo Normal'
        : '<i class="fa-solid fa-eye" aria-hidden="true"></i> Modo Nocturno';
}

document.addEventListener("DOMContentLoaded", () => {
    const modoActivo = localStorage.getItem("modoInclusivo") === "true";
    if (modoActivo) {
        document.body.classList.add("modo-inclusivo");
    }
    actualizarBotonModoInclusivo(modoActivo);

    const btnMusica = document.getElementById("btn-musica");
    if (btnMusica && localStorage.getItem("musicaActiva") === "true") {
        btnMusica.title = "Tocá para reanudar o pausar la música paraguaya";
    }
});

function toggleModoInclusivo() {
    document.body.classList.toggle("modo-inclusivo");
    const estaActivo = document.body.classList.contains("modo-inclusivo");
    localStorage.setItem("modoInclusivo", String(estaActivo));
    actualizarBotonModoInclusivo(estaActivo);
}

function mostrarDatosCreador() {
    alert(
        "Creador: Richard Medina\n" +
        "Ubicación: Trujui, Buenos Aires\n" +
        "Proyecto: Mbejú Tradicional - Trabajo Práctico JS (Potrero Digital)"
    );
}

function toggleMusica() {
    if (audioParaguay.paused) {
        audioParaguay.play()
            .then(() => {
                localStorage.setItem("musicaActiva", "true");
                actualizarBotonMusica(true);
            })
            .catch(() => {
                alert("Tocá de nuevo para habilitar la reproducción de audio.");
            });
    } else {
        audioParaguay.pause();
        localStorage.setItem("musicaActiva", "false");
        actualizarBotonMusica(false);
    }
}
