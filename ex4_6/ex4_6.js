// obtém elementos da página
const frm = document.querySelector("form");
const resp1 = document.querySelector("#resp1");
const resp2 = document.querySelector("#resp2");
const resp3 = document.querySelector("#resp3");
// "ouvinte" de evento, acionado quando o botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém o valor do saque 
    const saque = Number(frm.inSaque.value);
    // se o saque é multiplo de 10
    if(saque % 10 != 0) {
        alert("Valor inválido para notas disponíveis (R$ 10, 50 e 100)");
        frm.inSaque.focus();
        frm.inSaque.value = "";
        return;
    }
    // calcula notas de 100
    const notasCem = Math.floor(saque / 100); // resultado 2
    // quanto sobra para pagar
    let resto = saque % 100; // resultado 70
    // calcula notas de 50
    const notasCinquenta = Math.floor(resto / 50); // resultado 1
    // quanto ainda sobra
    resto = resto % 50; // resultado 20
    // calcula notas de 10
   const notasDez = Math.floor(resto / 10); //  resultado 2
   // exibe notas se houver
   if (notasCem > 0) {
    resp1.innerText = `Notas de R$ 100: ${notasCem}`
   }
   if(notasCinquenta > 0) {
    resp2.innerText = `Notas de R$ 50: ${notasCinquenta}`
   }
   if(notasDez > 0) {
    resp3.innerText = `Notas de R$ 10: ${notasDez}`
   } 
});