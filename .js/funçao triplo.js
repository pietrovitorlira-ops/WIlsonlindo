const prompt = require('prompt-sync')();
const alert = console.log;
function calcularTriplo(numero) {
    return numero * 3;
}

let valor = prompt("Digite um número:");
let numero = Number(valor);

let resultado = calcularTriplo(numero);
alert("O dobro é:" + resultado );