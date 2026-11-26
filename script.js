
const palavras = [
    "LEAO",
    "GORILA",
    "CHIMPANZE",
    "RINOCERONTE",
    "TIGRE",
    "ORANGOTANGO",
    "VOLEI",
    "CROCODILO",
    "URSO",
    "ELEFANTE"
];

let palavraSecreta = "";
let erros = 0;
let jogoAtivo = true;
let letrasCorretas = [];

const partes = [
    "cabeca",
    "corpo",
    "braco esquerdo",
    "braco direito",
    "perna esquerda",
    "perna direita"
];

function iniciarJogo() {
    palavraSecreta =
        palavras[Math.floor(Math.random() * palavras.length)];

    erros = 0;
    letrasCorretas = [];
    jogoAtivo = true;

    document.getElementById("erros").textContent = erros;
    document.getElementById("mensagem").textContent = "";

    partes.forEach(parte => {
        document.querySelector("." + parte.replace(" ", "."))
            .style.display = "none";
    });

    criarTeclado();
    atualizarPalavra();
}

function criarTeclado() {
    const teclado = document.getElementById("teclado");
    teclado.innerHTML = "";

    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(letra => {
        const botao = document.createElement("button");

        botao.textContent = letra;
        botao.addEventListener("click", () => verificarLetra(letra));

        teclado.appendChild(botao);
    });
}

function atualizarPalavra() {
    const exibicao = palavraSecreta
        .split("")
        .map(letra => letrasCorretas.includes(letra) ? letra : "_")
        .join(" ");

    document.getElementById("palavra").textContent = exibicao;

    if (!exibicao.includes("_")) {
        finalizarJogo(true);
    }
}

function verificarLetra(letra) {
    if (!jogoAtivo || letrasCorretas.includes(letra) ||
        document.querySelector(`#teclado button:disabled`)) {
        if (!jogoAtivo || letrasCorretas.includes(letra)) return;
    }

    const botoes = document.querySelectorAll("#teclado button");

    botoes.forEach(botao => {
        if (botao.textContent === letra) {
            botao.disabled = true;
        }
    });

    if (palavraSecreta.includes(letra)) {
        letrasCorretas.push(letra);
    } else {
        erros++;
        document.getElementById("erros").textContent = erros;
        desenharForca();
    }

    atualizarPalavra();

    if (erros >= 6) {
        finalizarJogo(false);
    }
}

function desenharForca() {
    const parte = document.querySelector(
        "." + partes[erros - 1].replace(" ", ".")
    );

    parte.style.display = "block";
}

function finalizarJogo(venceu) {
    jogoAtivo = false;

    const mensagem = document.getElementById("mensagem");

    if (venceu) {
        mensagem.textContent =
            "🏆 Parabéns! Você venceu!";
        mensagem.style.color = "green";
    } else {
        mensagem.textContent =
            "😢 Você perdeu! Palavra: " + palavraSecreta;
        mensagem.style.color = "red";
    }

    document.querySelectorAll("#teclado button").forEach(botao => {
        botao.disabled = true;
    });
}

function reiniciarJogo() {
    iniciarJogo();
}

iniciarJogo();
