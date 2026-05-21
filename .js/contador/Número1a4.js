const prompt = require('prompt-sync')();

let numero;

do {
 numero = parseInt(prompt("Digite um número entre 1 e 4: "));

  if (numero < 1 || numero > 4); {
    console.log("Entrada inválida");
  }
} while (numero < 1 || numero > 4);


console.log(`Você digitou o número correto: ${numero}`);

ERRADO