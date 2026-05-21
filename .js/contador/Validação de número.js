const readline = require('readline');

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question("Digite o seu número: ", function(n1){
    
let numero = 1;

do {
    console.log("Contador: ",numero);
    numero++;
} while (numero <= 10);

})