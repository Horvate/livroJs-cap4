// obtém elementos da página
const frm = document.querySelector("form");
const resp1 = document.querySelector("#resp1");
const resp2 = document.querySelector("#resp2");
// cria "ouvinte" de evento, acionado quando botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita envio do form
    e.preventDefault();
    // obtém conteúdo dos campos
    const ladoA = Number(frm.inLadoA.value);
    const ladoB = Number(frm.inLadoB.value);
    const ladoC = Number(frm.inLadoC.value);
    if ( ladoA == ladoB && ladoB == ladoC ) {
        resp1.innerHTML = `Lados podem formar um triângulo`
        resp2.innerHTML = "Tipo: Equilátero"
    }
    else if ( ladoA == ladoB || ladoA == ladoC || ladoB == ladoC ) {
        resp1.innerHTML = `Lados podem formar um triângulo`
        resp2.innerHTML = "Tipo: Isósceles"
    } else {
         resp1.innerHTML = `Lados podem formar um triângulo`
        resp2.innerHTML = "Tipo: Escaleno"
    }

});