const gota = document.getElementById("gota");
const charco = document.getElementById("charco");

let tiempo = 0;
let tamaño = 50;

function animarGota() {
    let posicion = 0;

    const caida = setInterval(() => {
        posicion += 5;
        gota.style.top = posicion + "px";

        if (posicion >= 250) {
            clearInterval(caida);

            // Reinicia la gota arriba
            gota.style.top = "0px";

            // Aumenta el charco
            tamaño += 2;
            charco.style.width = tamaño + "px";
        }
    }, 20);
}

const intervalo = setInterval(() => {
    tiempo++;

    animarGota();

    // Reinicio al minuto
    if (tiempo >= 60) {
        tiempo = 0;
        tamaño = 50;
        charco.style.width = tamaño + "px";
    }
}, 1000);