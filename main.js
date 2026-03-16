let cartasJugador = [];
let cartasMaquina = [];

document.getElementById("pedir").disabled = true;
document.getElementById("plantarse").disabled = true;

const palos = ["♠","♥","♦","♣"];

let nameCard = {
    1: "1",
    2: "2",
    3: "3",
    4: "4",
    5: "5",
    6: "6",
    7: "7",
    8: "8",
    9: "9",
    10: "10",
    11: "J",
    12: "Q",
    13: "K",
    14: "A"
};

let value = {
    "1": 1,
    "2": 2,
    "3": 3,
    "4": 4,
    "5": 5,
    "6": 6,
    "7": 7,
    "8": 8,
    "9": 9,
    "10": 10,
    "J": 10,
    "Q": 10,
    "K": 10,
    "A": 11
};

function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function obtenerCarta() {
    let numero = numeroAleatorio(1, 14);
    let cartaNombre = nameCard[numero];
    let cartaValor = value[cartaNombre];
    
    let palo = palos[Math.floor(Math.random()*palos.length)];
    
    return {
        nombre: cartaNombre,
        valor: cartaValor,
        palo: palo
    };
}

function actualizarPantalla() {

    let puntajeJugador = calcularPuntaje(cartasJugador);
    let puntajeMaquina = calcularPuntaje(cartasMaquina);

    document.getElementById("jugador").textContent =
        cartasJugador.map(c => c.nombre).join(" ") +
        " → " + puntajeJugador;

    document.getElementById("maquina").textContent =
        cartasMaquina.map(c => c.nombre).join(" ") +
        " → " + puntajeMaquina;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function plantarse() {

    let puntajeJugador = calcularPuntaje(cartasJugador);
    let puntajeMaquina = calcularPuntaje(cartasMaquina);

    if (puntajeJugador > 21) {
        alert("Gana la máquina 🤖");
        return;
    }

    while (!(puntajeMaquina === puntajeJugador) && (puntajeMaquina < 21 && puntajeMaquina <= puntajeJugador)) {
        await sleep(750);
        let carta = obtenerCarta();
        cartasMaquina.push(carta);
        repartirCarta(carta, "cartas-maquina");
        await sleep(500);
        puntajeMaquina = calcularPuntaje(cartasMaquina);
        actualizarPantalla();
    }

    await sleep(750);
    determinarGanador();

    document.getElementById("pedir").disabled = true;
    document.getElementById("plantarse").disabled = true;
}

function determinarGanador() {

    let puntajeJugador = calcularPuntaje(cartasJugador);
    let puntajeMaquina = calcularPuntaje(cartasMaquina);
    if (((puntajeJugador == 21) && (puntajeMaquina == 21)) || (puntajeMaquina == puntajeJugador)) {
        alert("Empate 🤝");
    }
    else if (puntajeMaquina > 21) {
        alert("Ganaste 🎉");
    }
    else if (puntajeMaquina > puntajeJugador) {
        alert("Gana la máquina 🤖");
    }
    document.getElementById("pedir").disabled = true;
    document.getElementById("plantarse").disabled = true;
}

function calcularPuntaje(cartas) {
    let total = 0;

    for (let carta of cartas) {
        total += carta.valor;
    }

    return total;
}

function pedirCartaJugador() {
    let carta = obtenerCarta();
    cartasJugador.push(carta);
    repartirCarta(carta,"cartas-jugador");
}

function pedirCartaMaquina() {
    let carta = obtenerCarta();
    cartasMaquina.push(carta);
    repartirCarta(carta,"cartas-maquina");
}

async function pedirCarta() {
    pedirCartaJugador();
    actualizarPantalla();

    let puntaje = calcularPuntaje(cartasJugador);

    if (puntaje > 21) {
        alert("Te pasaste 💀");
        document.getElementById("pedir").disabled = true;
        document.getElementById("plantarse").disabled = true;
    }

    if (puntaje === 21) {
        alert("Blackjack 😎🎉");
        document.getElementById("pedir").disabled = true;
        document.getElementById("plantarse").disabled = true;
        plantarse();
    }

}

document.getElementById("jugar")
        .addEventListener("click", jugar);

document.getElementById("pedir")
        .addEventListener("click", pedirCarta);

document.getElementById("plantarse")
        .addEventListener("click", plantarse);

function jugar() {
    limpiarMesa();
    document.getElementById("pedir").disabled = false;
    document.getElementById("plantarse").disabled = false;
    cartasJugador = [];
    cartasMaquina = [];

    pedirCartaJugador();
    pedirCartaMaquina();

    actualizarPantalla();
}

function mostrarCarta(carta, contenedorId) {

    const contenedor = document.getElementById(contenedorId);

    const divCarta = document.createElement("div");
    divCarta.classList.add("carta");

    divCarta.textContent = carta.nombre;

    if(carta.palo === "♥" || carta.palo === "♦"){
        divCarta.classList.add("roja");
    }else{
        divCarta.classList.add("negra");
    }   

    contenedor.appendChild(divCarta);
}

function limpiarMesa(){

    document.getElementById("cartas-jugador").innerHTML = "";
    document.getElementById("cartas-maquina").innerHTML = "";
}

function repartirCarta(carta, destino){

    const mazo = document.getElementById("mazo");
    const zona = document.getElementById(destino);

    const rectMazo = mazo.getBoundingClientRect();
    const rectDestino = zona.getBoundingClientRect();

    const anchoCarta = 70;
    const separacion = 15;

    const offset = zona.children.length * (anchoCarta + separacion);

    const cartaDiv = document.createElement("div");
    cartaDiv.className = "flip-card carta-animada";

    const inner = document.createElement("div");
    inner.className = "flip-inner";

    const dorso = document.createElement("div");
    dorso.className = "cara dorso";
    dorso.textContent = "░░";

    const frente = document.createElement("div");
    frente.className = "cara frente";

    frente.innerHTML = `
    <div class="corner top">${carta.nombre}</div>
    <div class="center">${carta.palo}</div>
    <div class="corner bottom">${carta.nombre}</div>
    `;

    if(carta.palo === "♥" || carta.palo === "♦"){
        frente.style.color = "red";
    }else{
        frente.style.color = "black";
    }

    inner.appendChild(dorso);
    inner.appendChild(frente);
    cartaDiv.appendChild(inner);

    cartaDiv.style.position = "absolute";
    cartaDiv.style.left = rectMazo.left + "px";
    cartaDiv.style.top = rectMazo.top + "px";

    document.body.appendChild(cartaDiv);

    setTimeout(()=>{

        cartaDiv.style.left = rectDestino.left + offset + "px";
        cartaDiv.style.top = rectDestino.top + 5 + "px";

    },50);

    setTimeout(()=>{

        zona.appendChild(cartaDiv);

        cartaDiv.style.position="relative";
        cartaDiv.style.left="0";
        cartaDiv.style.top="0";

    },700);

    setTimeout(()=>{
        inner.classList.add("volteada");
    },900);
}