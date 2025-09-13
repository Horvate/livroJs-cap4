// cria referência ao form e elemento aonde será exibida a resposta
const frm = document.querySelector("form");
const resp = document.querySelector("h3");
// "ouvinte" de evento, acionado quando o botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém valores do form
    const nome = frm.inNome.value;
    const masculino = frm.inMasculino.checked;
    const altura = Number(frm.inAltura.value);
    // declara a variável peso
    let peso 
    // se masculino (ou if masculino == true)
    if(masculino) {
        // math.pow eleva ao quadrado
        peso = 22 * Math.pow(altura, 2);
    } else {
        peso = 21 * Math.pow(altura, 2);
    }
    // apresenta a resposta (altera o conteúdo do elemento h3 da página)
    resp.innerHTML = `${nome}: Seu peso ideal é ${peso.toFixed(3)} kg`
});
frm.addEventListener("reset", () => {
    // limpa o conteúdo do elemento h3 que exibe a resposta
    resp.innerText = ""
}); 


