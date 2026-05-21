const prompt = require('prompt-sync')();
const alert = console.log;
function calcularnumeros(n1,n2) {
    return n1 * n2
}

let valor = prompt("Digite o comprimento da base:");
let valor2 = prompt("Digite a altura:");
let numero1 = Number(valor);
let numero2 = Number(valor2);

let resultado = calcularnumeros(numero1,numero2);
alert(`A soma é: ${resultado} m²`);