const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite o valor a sacar: ', function(Q) {

   

    Q = Number(Q);
    let valor50 = Math.floor (Q/50);
    Q = Q%50
    Q = Number(Q);
    let valor20 = Math.floor (Q/20);
    Q = Q%20
    Q = Number(Q);
    let valor10 = Math.floor (Q/10);
    Q = Q%10


    console.log(`Cedulas de R$50: ${valor50}`);
    console.log(`Cedulas de R$20: ${valor20}`);
    console.log(`Cedulas de R$10: ${valor10}`);

        rl.close();

})
    
