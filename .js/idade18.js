const readline = require('readline');

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question("Digite a sua idade ", function(n1){


        let idade = parseFloat(n1);


         if (idade >= 18) {
    console.log("Acesso permitido."); 
         } else {
            console.log("Acesso negado.");
         }

            rl.close();
         
})