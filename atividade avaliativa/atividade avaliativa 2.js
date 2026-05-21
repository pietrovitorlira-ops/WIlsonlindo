const readline = require('readline');

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

    rl.question('Escolha uma opção acima de (1-3): ', function(opcao) {
console.log(`
    --- Banco do Brasil ---
    1. Dolar
    2. Euro
    3. Libras Estelinas
    -----------------------------`);
 
        rl.question('Digite o valor a ser convertido: ', function(n1) {
            switch (parseInt(opcao)) {

        let RS = parseFloat(n1);
        let dolar = (RS / 5.27);
        let Euro = (RS / 6.40);
        let Libras =(RS / 6.94);


         if (RS === 1) {
    console.log("O valor convertido é",dolar); 
          } else if (RS === 2) {
            console.log("O valor convertido é",Euro);
         } else if (RS === 3) {
          console.log("O valor convertido é",Libras);
         } else {
            console.log("Invalido, digite outro valor");

            rl.close();
         
        }})
    

          /* 5,27 6,40 e 6,94 */
