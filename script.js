// @ts-nocheck

const botao = document.getElementById("surpresa");
const mensagem = document.getElementById("mensagem");

const envelope = document.getElementById("envelope");
const carta = document.getElementById("carta");

botao.addEventListener("click", function() {
    mensagem.innerHTML = `
        Você é muito especial para mim! 💗
        <br><br>
        Esse pequeno presente foi feito
        especialmente para você. 🌷
    `;

    botao.innerHTML = "Eu te adoro! 💕";

    for (let i = 0; i < 20; i++) {
        const coracao = document.createElement("span");

        coracao.classList.add("heart");
        coracao.innerHTML = "💗";

        coracao.style.left = Math.random() * 100 + "vw";
        coracao.style.animationDelay = Math.random() * 2 + "s";

        document.body.appendChild(coracao);

        setTimeout(function() {
            coracao.remove();
        }, 6000);
    }
});

envelope.addEventListener("click", function() {
    carta.classList.toggle("aberta");
});

function responder(resposta) {
    const resultado = document.getElementById("respostaQuiz");

    resultado.innerHTML =
        "Resposta registrada: " + resposta +
        "<br><br>Mas a verdade é que eu gosto de muitos detalhes seus. 💗";
}

function revelarSurpresa() {
    const mensagem = document.getElementById("mensagemSecreta");

    mensagem.style.display = "block";
}

function entrarNoSite() {
    const tela = document.getElementById("telaInicial");

    tela.style.display = "none";
}
