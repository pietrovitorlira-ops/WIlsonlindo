const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Preço da compra: ", function(n1) {

    let valor = parseFloat(n1);
    let desconto = 0;
    let percentual = "";

    if (valor >= 500) {
        desconto = valor * 0.20;
        percentual = "20%";
    } else if (valor >= 200) {
        desconto = valor * 0.10;
        percentual = "10%";
    } else if (valor >= 100) {
        desconto = valor * 0.05;
        percentual = "5%";
    } else {
        desconto = 0;
        percentual = "0%";
    }

    let valorFinal = valor - desconto;

    console.log("");
    if (desconto > 0) {
        console.log(`Valor: R$ ${valor.toFixed(2)}`);
        console.log(`Desconto (${percentual}): ${desconto.toFixed(2)}`);
        console.log(`Total: R$ ${valorFinal.toFixed(2)}`);
    } else {
        console.log("Valor abaixo de R$ 100. Sem desconto aplicado.");
        console.log(`Total = 500: R$ ${valor.toFixed(2)}`);
    }
    console.log("");

    rl.close();
});