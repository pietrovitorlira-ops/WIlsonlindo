const readline = require('readline');

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question("Digite a sua idade ", function(n1){


        let idade = parseFloat(n1);


         if (idade <= 12) {
    console.log("Criança.");
         } else if (idade <= 17) {
            console.log("Adolescente"); 
         } else if (idade <= 59) {
            console.log("Adulto"); 
         } else {
            console.log("Idoso.");
         }

            rl.close();
         
})