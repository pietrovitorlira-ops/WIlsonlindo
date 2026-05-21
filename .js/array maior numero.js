const prompt = require('prompt-sync')();
const alert = console.log;

const numeros = [1, 2, 3, 4, 5];
let maior = numeros[0];

for (let i = 1; i < numeros.length; ++i) {
    if (numeros[i] > maior) {
        maior = numeros[i];

    }

}
alert("O maior número é: " + maior);