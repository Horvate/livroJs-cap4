// cria referência ao form e elementos de resposta do programa
const frm = document.querySelector("form");
const resp1 = document.querySelector("h3");
const resp2 = document.querySelector("h4");
// cria um "ouvinte" de evendo, acionado quando o botão submit for clicado
frm.addEventListener("submit", (e) => {
    // obtém valores do form
    const nome = frm.inNome.value;
    const nota1 = Number(frm.inNota1.value);
    const nota2 = Number(frm.inNota2.value);
    // calcula média das notas
    const media = (nota1 + nota2) / 2;
    resp1.innerHTML = `Média das Notas ${media.toFixed(2)}`;
    // cria as condições
    if(media >= 7){
        // altera o texto e estilo da cor do elemento 
        resp2.innerHTML = `Parabéns ${nome}! Você foi aprovado(a)`;
        resp2.style.color = "Blue";
    } else {
        resp2.innerHTML = `Ops ${nome}... Você foi reprovado(a)`;
        resp2.style.color = "red";
    }
    // evita o envio do form
    e.preventDefault();
});