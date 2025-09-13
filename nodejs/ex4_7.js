// adiciona o pacote prompt-sync
const prompt = require('prompt-sync')({sigint: true});
// lê dados de entrada
const pessoas = Number(prompt("N° Pessoas: "));
const peixes = Number(prompt("N° Peixes: "));
// declara a variável pagar
let pagar
// condição definida no exemplo
if(peixes <= pessoas) {
    pagar = pessoas * 20;
} else {
    pagar =(pessoas * 20) + ((peixes - pessoas) * 12);
}
console.log(`Pagar R$: ${pagar.toFixed(2)}`);