// obtém elementos da página
const frm = document.querySelector("form");
const resp = document.querySelector("h3");
// "ouvinte" de evento, acionado quando o botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém número digitado no form
    const numero = Number(frm.inNumero.value);
    // calcula raiz quadrada do número
    const raiz = Math.sqrt(numero);
    // se valor da raiz for número inteiro
    if(Number.isInteger(raiz)) {
        // ... mostra a raiz
        resp.innerHTML = `Raiz: ${raiz}`;
    // senão,
    } else {
        // ...mostra mensagem
        resp.innerHTML = `Não há Raiz exta para ${numero}`;
    }
});
