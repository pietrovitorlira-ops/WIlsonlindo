const readline = require('readline');

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

rl.question("Digite um número:",function(cont) {
    cont=Number(cont)
for (let i = 0; i <= 10; i++) {
    console.log(`${cont} + ${i} = ${cont+i}`);

    let número = parseFloat(n1);
    if (número = positivo) {
    console.log(`${positivo}`);
         } else {
            console.log(`${negativo}`);
         }

    rl.close();
}}
);