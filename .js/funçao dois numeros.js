const prompt = require('prompt-sync')();
const alert = console.log;
function calcularnumeros(n1,n2) {
    return n1 + n2
}

let valor = prompt("Digite um primeiro número:");
let valor2 = prompt("Digite um segundo número:");
let numero1 = Number(valor);
let numero2 = Number(valor2);

let resultado = calcularnumeros(numero1,numero2);
alert("A soma é: " + resultado);