const prompt = require('prompt-sync')();
const alert = console.log;
function calcularResultado(numero) {
    return numero % 2 === 0;
}

let valor = prompt("Digite um número:");
let numero = Number(valor);

let resultado = calcularResultado(numero);
if(resultado) {
    alert("O número é PAR.");
} else {
    alert("O número é ÍMPAR.");
}

