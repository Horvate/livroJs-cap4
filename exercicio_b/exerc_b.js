// obtém elementos da pagina
const frm = document.querySelector("form");
const resp = document.querySelector("h3");
// cria um "ouvinte" de evento, acionado quando botão submit for clicado
frm.addEventListener("submit", (e) => {
    // evita o envio do form
    e.preventDefault();
    // obtém dados dos campos
    const veloPermi = Number(frm.inVelocidadePermitida.value);
    const veloCondu = Number(frm.inVelocidadeCondutor.value);
    // condição "sem multa"
    if(veloCondu <= veloPermi) {
        resp.innerHTML = `Situação: Sem Multa`
        return
    } 
    // soma das multas
    const multaLeve = (veloPermi * 0.20) + veloPermi;
    // condição "multa leve"
    if (veloCondu > veloPermi || veloCondu <= multaLeve) {
        resp.innerHTML = `Situação: Multa Leve`;
    } 
    // condição "Multa Grave"
    if (veloCondu > multaLeve) {
        resp.innerHTML = "Situação: Multa Grave"
    }
});