// adiiona o pacote prompt-sync
const prompt = require("prompt-sync")({sigint: true});
// lê dados de entrada
const valor = Number(prompt("Valor da Compra R$: "));
// aux = n° de parcelas sem condições
const aux = Math.floor(valor / 20);
// operador ternário
const parcelas = aux == 0 ? 1 : aux > 6 ? 6 : aux;
// calculo do valor das parcelas
const valorParcela = valor / parcelas; 
console.log(`Pode pagar em ${parcelas}x de R$: ${valorParcela.toFixed(2)}`);