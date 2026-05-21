const readline = require('readline');

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question("Digite o primeiro número ", function(n1){

        let Número1 = parseFloat(n1);

         if (Número1 > 100) {
    console.log("Número maior que 100"); 
         }

            rl.close();
         
})