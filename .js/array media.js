const prompt = require('prompt-sync')();
const alert = console.log;

const numeros = [10, 20, 30];


let soma = numeros[0] + numeros[1] + numeros[2];

let media = soma / numeros.length;

console.log("A média é:", media);