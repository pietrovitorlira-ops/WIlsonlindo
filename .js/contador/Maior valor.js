const prompt = require('prompt-sync')();

let nmaior = 0;
let n;

console.log ("Digite os números (digite 0 para encerrar):");
 do {
n = parseInt(prompt("Valor: "));
if (n > nmaior) {
    maior = n;
}
  
} while (n !== 0);


console.log(`O maior valor digitado foi: ${nmaior}`);

ERRADO