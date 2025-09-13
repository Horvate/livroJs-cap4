// adiciona o pacote prompt-sync
const prompt = require("prompt-sync")({sigint: true});
// lê o número
const numero = Number(prompt("Número (centena):"));
// cria a condição
if(numero < 100 || numero >= 1000) {
    console.log("Erro.. deve ser uma centena");
    return
}
// obtém 1° número
const num1 = Math.floor(numero / 100);
// o que sobra (dezena)
const sobra = numero % 100;
// obtém 2° número
const num2 = Math.floor(sobra / 10);
// obtém 3° número
const num3 = sobra % 10;
// exibe o número invertido
console.log(`Invertido: ${num3}${num2}${num1}`) 