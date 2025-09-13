// obtém elementos da pagina 
const frm = document.querySelector("form");
const resp1 = document.querySelector("#resp1");
const resp2 = document.querySelector("#resp2");
// cria "ouvinte" de evento, acionado quando botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém conteúdo digitado no campo
    const valor = Number(frm.inValor.value);
    // declara variaveis minutos e valores
    const min30 = 1.00;
    const min60 = 1.75;
    const min120 = 3.00;
    // cria as comdiçôes
    if (valor < min30) {
        resp1.innerHTML = "Valor Insuficiente";
        return
    } else {
        // calcula o troco
        const troco = valor - min30;
        // apresenta a respostas
        resp1.innerHTML = `Tempo: 30 min`;
        resp2.innerHTML = `Troco R$: ${troco.toFixed(2)}`;
    }
    if (valor >= min60) {
        const troco = valor - min60;
        resp1.innerHTML = `Tempo: 60 min`;
        resp2.innerHTML = `Troco R$: ${troco.toFixed(2)}`;
    }
    if (valor >= min120) {
        const troco = valor - min120;
        resp1.innerHTML = `Tempo: 120 min`;
        resp2.innerHTML = `Troco R$: ${troco.toFixed(2)}`;
    }
});