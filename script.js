function crearNieve() {
    const nieve = document.createElement("div");

    nieve.classList.add("copo");
    nieve.innerHTML = "❄";

    nieve.style.left = Math.random() * 100 + "vw";
    nieve.style.fontSize = (10 + Math.random() * 20) + "px";
    nieve.style.opacity = Math.random();
    nieve.style.animationDuration = (3 + Math.random() * 5) + "s";

    document.getElementById("nieve").appendChild(nieve);

    setTimeout(() => {
        nieve.remove();
    }, 8000);
}

setInterval(crearNieve, 150);

const regalos = document.querySelectorAll(".regalo");
const mensaje = document.getElementById("mensajeRegalo");

regalos.forEach(regalo => {

    regalo.addEventListener("click", function() {

        const frase = this.getAttribute("data-frase");

        mensaje.textContent = frase;

        mensaje.classList.remove("mostrar");

        void mensaje.offsetWidth;

        mensaje.classList.add("mostrar");

    });

});