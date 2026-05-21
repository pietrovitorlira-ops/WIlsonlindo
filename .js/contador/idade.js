const prompt = require('prompt-sync')();

let maiores50 = 0;
let menores21 = 0;
let idade = 0;

while (idade !== -99) {
  idade= parseInt(prompt("Digite a idade: "));

  if (idade !== -99) {
    if (idade < 21) {
        menores21++;
    } else if (idade > 50) {
        maiores50++;
    }
    }
  }

console.log(`Total de pessoas com menos de 21 anos: ${menores21}`);
console.log(`Total de pessoas com mais de 50 anos: ${maiores50}`);