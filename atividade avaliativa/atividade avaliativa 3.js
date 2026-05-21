const readline = require('readline');

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question("Digite o valor: ", function(n1){

        let valor = parseFloat(n1);


         if (valor >= 90) {
    console.log("A"); 
          } else if (valor >= 80) {
            console.log("B");
         } else if (valor >= 70) {
          console.log("C");
         } else if (valor >= 60) {
          console.log("D");
         } else if (valor <60) {
          console.log("F");
         }

            rl.close();
         
        })