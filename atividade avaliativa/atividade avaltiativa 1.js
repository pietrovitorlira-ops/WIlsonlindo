const readline = require('readline');

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question("Digite o seu salário: ", function(n1){


        let salário = parseFloat(n1);

         if (salário > 2000) {
    console.log("Crédito liberado");

         } else {
            console.log("Crédito em Análise");
         }

            rl.close();
         
})