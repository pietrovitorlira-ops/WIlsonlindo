const readline = require('readline');

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question("Digite o seu número ", function(n1){


        let número = parseFloat(n1);

         if (número > 0) {
    console.log("Número positivo");
          } else if (número === 0) {
            console.log("Número igual a zero");
         } else {
            console.log("Número negativo");
         }

            rl.close();
         
})