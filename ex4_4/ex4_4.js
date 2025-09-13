// cria referência ao form e elemento onde será exibida a resposta
const frm = document.querySelector("form");
const resp = document.querySelector("h3");
// "ouvinte" de evento, acionado quando o botão submit for clicado
frm.addEventListener("submit", (e) => {
// evita o envio do form
e.preventDefault();
// obtém e converte o conteúdo do campo inBrasil
const horaBasil = Number(frm.inHoraBrasil.value);
// calcula o horário na França
let horaFranca = horaBasil + 5;
// se passar das 24 horas na França
if(horaFranca > 24) {
    //subtrai 24
    horaFranca = horaFranca - 24;
}
// exibe a resposta (altera o conteúdo do elemento h3 da página)
resp.innerHTML = `Hora na França ${horaFranca.toFixed(2)}`;
});