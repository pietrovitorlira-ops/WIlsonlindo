const prompt = require('prompt-sync')();

let num = parseInt(prompt("Digite um número: "));

if (num >= 100 && num <== 200) {
    console.log("Voce digitou um numero entre 100 e 200");
} else {
    console.log("Voce digitou um numero fora da faixa entre 100 e 200");
}