const nomeCapitulo = document.getElementById("capitulo")
const audio = document.getElementById("audio-capitulo");
const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoCapituloAnterior = document.getElementById("anterior");

const qtdCapitulos = 10;


let taTocando = false;
let capituloAtual = 1;


//funções
function tocarFaixa() {
    console.log("Botão clicado");
    audio.play();
    taTocando = true;
    botaoPlayPause.classList.add("tocando");
}

function pausarFaixa() {
    console.log("Botão clicado");
    audio.pause();
    taTocando = false;
    botaoPlayPause.classList.remove("tocando");
}

function tocarOuPausarFaixa () {
    if (taTocando === true) {
        pausarFaixa();
    } else {
        tocarFaixa();
    }
}


function capituloAnterior() {
    pausarFaixa();

    if (capitulo === 1) {
        capitulo = qtdCapitulos;
    } else {
        capitulo -= 1;
    }

    audio.src = "./audio/" + capitulo + ".mp3"; nomeCapitulo.innerText = "Capítulo" + capitulo;
}


function proximoCapitulo() {
    pausarFaixa ();

    if (capitulo < qtdCapitulos) {
        capitulo += 1;
    } else {
        capitulo = 1;
    }

    audio.src = "./audio/" + capitulo + ".mp3"; nomeCapitulo.innerText = "Capítulo" + capitulo;
} 


//eventos
botaoPlayPause.addEventListener("click", tocarOuPausarFaixa);
botaoCapituloAnterior.addEventListener("click", capituloAnterior);
botaoProximoCapitulo.addEventListener("click", proximoCapitulo);

audio.addEventListener("ended", proximoCapitulo);


