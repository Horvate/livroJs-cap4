// obtém elementos da página
const frm = document.querySelector("form");
const resp = document.querySelector("h3");
// "ouvinte" de evento, acionado quando botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém número digitado no form
    const num = Number(frm.inNumero.value);
    // cria a condição
    if(num % 2 == 0) {
        resp.innerHTML = `${num} é par`
    } else {
        resp.innerHTML = `${num} é impar`
    }
    // condição com operador ternário 
    const condicao = num % 2 == 0 ? `${num} é par` : `${num} é impar`;
    // exibe resposta no console
    console.log(condicao);
})