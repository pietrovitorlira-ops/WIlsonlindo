const prompt = require('prompt-sync')();
const alert = console.log;
function calcularDobro(numero) {
    return numero * 2;
}

let valor = prompt("Digite um número:");
let numero = Number(valor);

let resultado = calcularDobro(numero);
alert("O dobro é:" + resultado );